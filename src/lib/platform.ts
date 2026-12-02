import { env as cfEnv } from 'cloudflare:workers';

export type DbStatement = {
  bind: (...values: unknown[]) => DbStatement;
  first: <T = Record<string, unknown>>() => Promise<T | null>;
  all: <T = Record<string, unknown>>() => Promise<{ results: T[] }>;
  run: () => Promise<unknown>;
};

export type DbClient = {
  prepare: (query: string) => DbStatement;
  batch: (statements: DbStatement[]) => Promise<unknown[]>;
};

export type FileMeta = { type?: string };

export type FileStore = {
  get: (key: string, type: 'stream') => Promise<ReadableStream<Uint8Array> | null>;
  getWithMetadata: <M = FileMeta>(
    key: string,
    type: 'stream',
  ) => Promise<{ value: ReadableStream<Uint8Array> | null; metadata: M | null }>;
  put: (key: string, value: Uint8Array | ArrayBuffer | string, opts?: { metadata?: FileMeta }) => Promise<void>;
  delete: (key: string) => Promise<void>;
};

const rawEnv = cfEnv as unknown as Record<string, unknown>;

/** Reads secrets/vars from Cloudflare Workers env or Node process.env. */
export function getEnv(key: string): string | undefined {
  const val = rawEnv?.[key];
  if (typeof val === 'string') return val;
  return typeof process !== 'undefined' ? process.env?.[key] : undefined;
}

export const getDb = () => rawEnv.DB as DbClient;
export const getFiles = () => rawEnv.FILES as FileStore;

/** Resolves client IP behind Cloudflare, AWS CloudFront/ALB, or direct Node requests. */
export function getClientIp(request: Request, fallback = ''): string {
  const cf = request.headers.get('cf-connecting-ip')?.trim();
  if (cf) return cf;
  const xff = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  if (xff) return xff;
  const xri = request.headers.get('x-real-ip')?.trim();
  return xri || fallback;
}
