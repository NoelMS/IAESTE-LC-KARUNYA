/**
 * Node/AWS compatibility shim aliased in place of `cloudflare:workers` when `DEPLOY_TARGET=aws`.
 * Implements D1-compatible SQLite (`node:sqlite`, Node >=22.12) and KV-compatible object storage
 * (Amazon S3 via SigV4 when `S3_BUCKET` is set, or local/EFS filesystem under `DATA_DIR`).
 */
import { createHash, createHmac } from 'node:crypto';
import { createReadStream, existsSync, mkdirSync, readdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve, sep } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { Readable } from 'node:stream';
import type { DbClient, DbStatement, FileMeta, FileStore } from './platform';

let dbInstance: DbClient | null = null;
let filesInstance: FileStore | null = null;

function normParam(v: unknown): string | number | bigint | Uint8Array | null {
  if (v === undefined || v === null) return null;
  if (typeof v === 'boolean') return v ? 1 : 0;
  if (typeof v === 'number' || typeof v === 'string' || typeof v === 'bigint' || v instanceof Uint8Array) return v;
  return String(v);
}

function createSqliteDb(): DbClient {
  const dataDir = resolve(process.env.DATA_DIR || './data');
  const dbPath = resolve(process.env.SQLITE_PATH || join(dataDir, 'iaeste.db'));
  mkdirSync(dirname(dbPath), { recursive: true });

  const sqlite = new DatabaseSync(dbPath);
  sqlite.exec('PRAGMA journal_mode = WAL; PRAGMA busy_timeout = 5000; PRAGMA foreign_keys = ON;');

  const migrationsDir = resolve(process.env.MIGRATIONS_DIR || './migrations');
  if (existsSync(migrationsDir)) {
    sqlite.exec(
      `CREATE TABLE IF NOT EXISTS _migrations (
         name TEXT PRIMARY KEY,
         applied_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
       )`,
    );
    const applied = new Set(
      (sqlite.prepare('SELECT name FROM _migrations').all() as { name: string }[]).map((r) => r.name),
    );
    const files = readdirSync(migrationsDir)
      .filter((f) => f.endsWith('.sql'))
      .sort((a, b) => a.localeCompare(b));
    for (const file of files) {
      if (applied.has(file)) continue;
      const sql = readFileSync(join(migrationsDir, file), 'utf8');
      sqlite.exec('PRAGMA foreign_keys = OFF; BEGIN IMMEDIATE;');
      try {
        sqlite.exec(sql);
        sqlite.prepare('INSERT INTO _migrations (name) VALUES (?)').run(file);
        sqlite.exec('COMMIT; PRAGMA foreign_keys = ON;');
      } catch (e) {
        sqlite.exec('ROLLBACK; PRAGMA foreign_keys = ON;');
        throw e;
      }
    }
  }

  type InternalStmt = DbStatement & { _exec: () => unknown };

  const makeStmt = (sql: string, params: unknown[] = []): InternalStmt => {
    const bound = params.map(normParam);
    const runSync = () => sqlite.prepare(sql).run(...bound);
    return {
      bind: (...values: unknown[]) => makeStmt(sql, values),
      first: async <T = Record<string, unknown>>() => {
        const row = sqlite.prepare(sql).get(...bound) as T | undefined;
        return row ? ({ ...row } as T) : null;
      },
      all: async <T = Record<string, unknown>>() => {
        const rows = sqlite.prepare(sql).all(...bound) as T[];
        return { results: rows.map((r) => ({ ...r }) as T) };
      },
      run: async () => runSync(),
      _exec: runSync,
    };
  };

  return {
    prepare: (query: string) => makeStmt(query),
    batch: async (statements: DbStatement[]) => {
      sqlite.exec('BEGIN IMMEDIATE;');
      try {
        const out = statements.map((s) => (s as InternalStmt)._exec());
        sqlite.exec('COMMIT;');
        return out;
      } catch (e) {
        sqlite.exec('ROLLBACK;');
        throw e;
      }
    },
  };
}

function sha256Hex(data: Uint8Array | string): string {
  return createHash('sha256').update(data).digest('hex');
}

function hmac(key: Uint8Array | string, data: string): Buffer {
  return createHmac('sha256', key).update(data).digest();
}

function encodeS3Key(key: string): string {
  return key
    .split('/')
    .map((seg) => encodeURIComponent(seg))
    .join('/');
}

function createS3FileStore(bucket: string): FileStore {
  const region = process.env.AWS_REGION || process.env.AWS_DEFAULT_REGION || 'ap-south-1';
  const endpoint = process.env.S3_ENDPOINT?.replace(/\/$/, '');
  const prefix = (process.env.S3_PREFIX || '').replace(/^\/+|\/+$/g, '');

  const fullKey = (k: string) => (prefix ? `${prefix}/${k.replace(/^\/+/, '')}` : k.replace(/^\/+/, ''));

  const requestS3 = async (method: string, key: string, body?: Uint8Array, contentType?: string) => {
    const accessKey = process.env.AWS_ACCESS_KEY_ID || '';
    const secretKey = process.env.AWS_SECRET_ACCESS_KEY || '';
    const sessionToken = process.env.AWS_SESSION_TOKEN;
    if (!accessKey || !secretKey) throw new Error('AWS_ACCESS_KEY_ID and AWS_SECRET_ACCESS_KEY are required for S3 storage.');

    const objectPath = encodeS3Key(fullKey(key));
    const url = endpoint
      ? new URL(`${endpoint}/${encodeURIComponent(bucket)}/${objectPath}`)
      : new URL(`https://${bucket}.s3.${region}.amazonaws.com/${objectPath}`);

    const now = new Date();
    const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, '');
    const dateStamp = amzDate.slice(0, 8);
    const payloadHash = sha256Hex(body ?? '');

    const headers: Record<string, string> = {
      host: url.host,
      'x-amz-content-sha256': payloadHash,
      'x-amz-date': amzDate,
    };
    if (contentType) headers['content-type'] = contentType;
    if (sessionToken) headers['x-amz-security-token'] = sessionToken;

    const signedKeys = Object.keys(headers).sort();
    const canonicalHeaders = signedKeys.map((k) => `${k}:${headers[k]}\n`).join('');
    const signedHeaders = signedKeys.join(';');
    const canonicalRequest = [method, url.pathname, url.search.slice(1), canonicalHeaders, signedHeaders, payloadHash].join('\n');

    const scope = `${dateStamp}/${region}/s3/aws4_request`;
    const stringToSign = ['AWS4-HMAC-SHA256', amzDate, scope, sha256Hex(canonicalRequest)].join('\n');
    const kDate = hmac(`AWS4${secretKey}`, dateStamp);
    const kRegion = hmac(kDate, region);
    const kService = hmac(kRegion, 's3');
    const kSigning = hmac(kService, 'aws4_request');
    const signature = createHmac('sha256', kSigning).update(stringToSign).digest('hex');

    headers.authorization = `AWS4-HMAC-SHA256 Credential=${accessKey}/${scope}, SignedHeaders=${signedHeaders}, Signature=${signature}`;
    return fetch(url, { method, headers, body: body ? Buffer.from(body) : undefined });
  };

  return {
    async get(key) {
      const res = await requestS3('GET', key);
      if (res.status === 404) return null;
      if (!res.ok) throw new Error(`S3 GET ${key} failed (${res.status})`);
      return res.body;
    },
    async getWithMetadata<M = FileMeta>(key: string) {
      const res = await requestS3('GET', key);
      if (res.status === 404) return { value: null, metadata: null };
      if (!res.ok) throw new Error(`S3 GET ${key} failed (${res.status})`);
      const type = res.headers.get('content-type') || undefined;
      return { value: res.body, metadata: (type ? { type } : null) as M | null };
    },
    async put(key, value, opts) {
      const bytes = typeof value === 'string' ? new TextEncoder().encode(value) : value instanceof Uint8Array ? value : new Uint8Array(value);
      const res = await requestS3('PUT', key, bytes, opts?.metadata?.type || 'application/octet-stream');
      if (!res.ok) throw new Error(`S3 PUT ${key} failed (${res.status}): ${await res.text()}`);
    },
    async delete(key) {
      const res = await requestS3('DELETE', key);
      if (!res.ok && res.status !== 404) throw new Error(`S3 DELETE ${key} failed (${res.status})`);
    },
  };
}

function createDiskFileStore(): FileStore {
  const root = resolve(process.env.DATA_DIR || './data', 'files');
  const rootPrefix = root.endsWith(sep) ? root : root + sep;
  const safePath = (key: string) => {
    const clean = key.replace(/^\/+/, '');
    const target = resolve(root, clean);
    if (!target.startsWith(rootPrefix)) throw new Error('Invalid file key');
    return target;
  };
  const metaPath = (p: string) => `${p}.meta.json`;

  return {
    async get(key) {
      const p = safePath(key);
      if (!existsSync(p)) return null;
      return Readable.toWeb(createReadStream(p)) as unknown as ReadableStream<Uint8Array>;
    },
    async getWithMetadata<M = FileMeta>(key: string) {
      const p = safePath(key);
      if (!existsSync(p)) return { value: null, metadata: null };
      let metadata: M | null = null;
      if (existsSync(metaPath(p))) {
        try {
          metadata = JSON.parse(readFileSync(metaPath(p), 'utf8')) as M;
        } catch {
          metadata = null;
        }
      }
      return { value: Readable.toWeb(createReadStream(p)) as unknown as ReadableStream<Uint8Array>, metadata };
    },
    async put(key, value, opts) {
      const p = safePath(key);
      mkdirSync(dirname(p), { recursive: true });
      const buf = typeof value === 'string' ? Buffer.from(value) : Buffer.from(value instanceof Uint8Array ? value : new Uint8Array(value));
      writeFileSync(p, buf);
      if (opts?.metadata) writeFileSync(metaPath(p), JSON.stringify(opts.metadata));
    },
    async delete(key) {
      const p = safePath(key);
      if (existsSync(p)) unlinkSync(p);
      if (existsSync(metaPath(p))) unlinkSync(metaPath(p));
    },
  };
}

export const env = new Proxy({} as Record<string, unknown>, {
  get(_, prop) {
    if (prop === 'DB') return (dbInstance ??= createSqliteDb());
    if (prop === 'FILES') {
      if (!filesInstance) {
        filesInstance = process.env.S3_BUCKET ? createS3FileStore(process.env.S3_BUCKET) : createDiskFileStore();
      }
      return filesInstance;
    }
    return typeof prop === 'string' ? process.env[prop] : undefined;
  },
});
