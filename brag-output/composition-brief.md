# Hyperframes Composition Brief: IAESTE LC Karunya

## Objective
Create a short launch-style brag video for IAESTE LC Karunya.

## Output
- Composition directory: `brag-output/composition/`
- Rendered video: `brag-output/brag.mp4`
- Format: landscape — 1920x1080
- Duration: 23.5 seconds

## Source Material
- Project root: `D:\iaeste-lc-karunya`
- Primary files read: `src/pages/index.astro`, `src/data/{site,stats,programs,testimonials}.ts`, `src/components/{Postcard,Marquee,Header}.astro`, `src/pages/offers/index.astro`, `src/pages/portal/apply/[id].astro`, `src/styles/global.css`
- Product name: IAESTE LC Karunya
- Tagline / strongest claim: "Engineering careers, built across borders."
- Key UI or visual moment to recreate: the portal apply form with in-browser document checks; the postcard with passport stamp
- Copy that must appear verbatim:
  - IAESTE · Local Committee Karunya, Coimbatore
  - Engineering careers, built across borders.
  - A small committee inside a very large network.
  - 80+ countries · 400k+ exchanges · 2001 founded
  - Download, fill, upload.
  - Everything is checked on your device before anything is uploaded.
  - Factsheet / Parent Undertaking Letter / Last semester marksheet
  - ✓ Passed all checks · ✓ Ready to upload · Everything passed. You can submit.
  - Submit application → · Application received.
  - In their words
  - “It made me more disciplined. I learned that I could survive anywhere alone.”
  - Work. Experience. Discover.
  - Applications currently open (from the Outgoing Internships facts)
- Fictional stand-ins: offer `DE-2026-0418`, Germany, "Research lab · Mechanical Engineering", "8–12 weeks", "Deadline: 14 Nov 2026, 5:00 pm". No names or emails.

## Creative Direction
- Tone preset: polished
- Creative direction: quiet editorial travel film: postcards, passport stamps, a boarding-pass calm
- Interpretation: long holds, soft crossfades/slides, Inter Tight mixed case, restraint.
- Angle: the site's own pieces (hero photo, stats, apply form, postcards) cut together so "built across borders" becomes one concrete crossing: a Factsheet going from Checking… to Application received.
- Hook: hero photo push-in + headline rising line by line.
- Outro / punchline: IAESTE mark, "Work. Experience. Discover.", "Applications currently open."
- Avoid:
  - Generic SaaS language
  - Abstract filler visuals
  - Unrelated visual redesign

## Visual Identity
- Background: `#0f0f0e` ink / `#f5f4f0` paper
- Text: `#111111` / `#f2f1ec`; muted `#62625d` / `#a9a8a2`
- Accent: `#0b4ea2`
- Display font: Inter Tight Variable (local woff2 from the project's node_modules)
- Body font: Inter Variable; marquee: Jost Variable
- Visual references from the project: hero gradient overlay, `.label` uppercase small tracking, postcard + stamp SVG, `.result--ok` green checks, black pill-less `.btn`

## Storyboard
Use the storyboard in `brag-output/brag-plan.md` as the creative contract.

1. Across borders — 4.0s — hero photo, label, headline
2. The network — 4.74s — heading + 3 counting stats
3. Apply — 6.0s — offer row → cursor Apply → 3 file checks → Submit → Application received.
4. In their words — 4.93s — two postcards + quote
5. Outro — 3.84s — mark, name, three words, "Applications currently open."

## Audio
- Audio role: warm bed with sparse accents
- Audio arc: fade in → tactile clicks in the apply flow → warm cards → logo resolve and fade out
- Music: `assets/music/happy-beats-business-moves-vol-12-by-ende-dot-app.mp3`
- Music treatment: ~0.3 volume, 1s fade in, 1s fade out
- Music cue guidance: bundled preset (vol-12, ~110 BPM). Locks: 8.74s, 13.11s, 19.66s. Beat grid: stats 4.91/6.00/7.09; outro words 20.75/21.28/21.84.
- Audio-reactive treatment: subtle or skipped (the `media-use` extraction helper is not installed here).
- Audio-coupled moments:
  - Scene 1 headline — soft impact
  - Scene 3 Apply / Submit — clicks at the cursor press
  - Scene 3 files — soft drops; "Application received." — warm success accent
  - Scene 4 postcards — soft card sounds
  - Scene 5 logo — one warm accent
- SFX selection guidance: low-HF-risk picks from `sfx-analysis.md` (impactSoft_medium_*, interface/click_00x, interface/drop_00x, interface/bong_001).
- Exact SFX choice: chosen after the animation exists.
- Audio files: copied into `brag-output/composition/assets/`

## Hyperframes Instructions
Hyperframes authoring skills are not installed on this machine; the composition follows the CLI's built-in docs (`hyperframes docs data-attributes|compositions|gsap|rendering`) and the scaffold's AGENTS.md contract. `hyperframes check` is the gate. Creation and rendering stay local.
