# Brag Plan: IAESTE LC Karunya

## What is this app?
The site of IAESTE's Karunya committee: it sends Karunya engineering students to paid internships in 80+ countries, welcomes international trainees to Coimbatore, and has a members portal where a student picks a live offer, uploads the Factsheet and Parent Undertaking Letter, and has them checked on their own device before anything is uploaded.

## The angle
A quiet, editorial travel film made from the site's own pieces: the trainees on the campus steps, the stats, the apply form, the postmarked postcards. The film moves from "built across borders" to an actual border crossing: one Factsheet goes from "Checking…" to "✓ Passed all checks" to "Application received." The global network and the small committee's careful tooling sit side by side.

## Hook (first 2-3 seconds)
Full-bleed hero photo (international trainees and Karunya students in traditional wear on the campus steps), slow push-in under the site's dark gradient. The headline rises line by line: **"Engineering careers, built across borders."**

## Key moments (the middle)
- The network in three numbers, counting up one at a time: **80+ countries**, **400k+ exchanges**, **2001 founded**, under "A small committee inside a very large network."
- The apply flow: a live-offer row, a cursor clicks **Apply →**, files drop into the form, each one flips to **✓ Passed all checks**, the submit button wakes up, and **Application received.** lands.
- Two postcards fan in with their passport stamps (SWITZERLAND · OUTGOING, BOLIVIA · INCOMING) beside the quote "It made me more disciplined. I learned that I could survive anywhere alone."

## Outro / punchline
The white IAESTE mark on ink, "IAESTE LC Karunya", then the marquee words one at a time: **Work. Experience. Discover.** Small closing label: "Applications currently open."

## User flow worth showing
Pick a live offer → upload Factsheet + PUL + marksheet, each checked in the browser ("✓ Passed all checks", "✓ Ready to upload") → "Submit application →" → "Application received."

Privacy: offers live in the production database, so the offer row uses a fictional stand-in (offer number `DE-2026-0418`, Germany, "Research lab · Mechanical Engineering", fictional deadline). No member names or emails appear. The testimonial quote is shown with its route ("Outgoing trainee · Karunya → Switzerland") instead of the student's name.

## Tone
- Preset: polished
- Creative direction: quiet editorial travel film: postcards, passport stamps, a boarding-pass calm
- Interpretation: generous holds, soft crossfades and slides, mixed-case Inter Tight headlines, no jokes or hype words; the product's own copy carries it. Five scenes instead of polished's usual 3-4, because the apply flow needs its own scene.

## Format: landscape — 1920x1080
## Duration: 23.5s

## Visual identity (from the project)
- Background: ink `#0f0f0e` (dark sections), paper `#f5f4f0` (light sections)
- Accent: IAESTE blue `#0b4ea2`
- Text: `#111111` on paper, `#f2f1ec` on ink, muted `#62625d` / `#a9a8a2`
- Success / error: `#2e7d4f` / `#a8321f` (apply form results)
- Postcard: paper `#fbfaf6`, stamp ink `#9c3a24`
- Display font: Inter Tight Variable (tight negative tracking)
- Body font: Inter Variable; marquee words in Jost Variable uppercase
- Strongest visual element: the postcard with its circular passport stamp, and the hero photo under the dark gradient

## Share copy (draft)
Engineering careers, built across borders. The new IAESTE LC Karunya site: live internship offers in 80+ countries, and an apply form that checks your Factsheet before you hit submit.

## Audio direction
- Role: warm, steady bed with sparse professional accents
- Music: `happy-beats-business-moves-vol-12-by-ende-dot-app.mp3` (steady and clean, polished)
- Music treatment: fade in over the first ~1s, sit at ~0.3, fade out over the last ~1s
- Music cue guidance: preset `assets/music/cues/happy-beats-business-moves-vol-12-by-ende-dot-app.music-cues.json`, ~110 BPM (beat every ~0.55s). Strong cues: 8.74s (cut into the apply flow), 13.11s (submit click), 19.66s (cut to outro). Beat-grid windows: stats at 4.91 / 6.00 / 7.09 (every other beat, text needs the hold); outro words at 20.75 / 21.28 / 21.84 (single words, stay on screen).
- Audio-reactive treatment: subtle if extraction is available (hero glow / postcard shadow presence); skip otherwise.
- SFX posture: sparse, motion-matched, low HF risk
- Audio-coupled moments: cursor clicks on Apply and Submit; files dropping into the form; "Application received."; postcards landing; logo payoff.
- Restraint rule: no SFX on every stat or every word; nothing louder than the music swell; no bells stacked.

## Storyboard

### Scene 1 — Across borders — 0.0–4.0s (4.0s)
Hero photo (`hero-2.jpg`) full-bleed with the site's left + bottom dark gradient, slow push-in. Label "IAESTE · Local Committee Karunya, Coimbatore" fades up, then the headline "Engineering careers, built across borders." rises in two lines and holds ~2.3s.
Sequential/interaction: headline lines rise one after another.
Audio intent: music fades in; one soft impact as the headline lands.
Audio-coupled idea: none beyond the headline hit.
Transition mood: soft crossfade → Scene 2

### Scene 2 — The network — 4.0–8.74s (4.74s)
Ink background. Label "Impact", heading "A small committee inside a very large network." Three stat columns arrive one by one and count up: 80+ countries, 400k+ exchanges, 2001 founded. Full set holds ~1s after the last.
Sequential/interaction: yes — 3 stats on every other beat (~1.1s apart), each holds.
Audio intent: steady; one quiet tick on the first stat only.
Audio-coupled idea: counter count-up.
Transition mood: clean slide-up → Scene 3 (beat-locked 8.74s)

### Scene 3 — Apply — 8.74–14.73s (6.0s)
Paper background. Left column: label "Offers", headline "Download, fill, upload.", then the lede "Everything is checked on your device before anything is uploaded." Right column: a UI card recreated from the site. First a live-offer row (offer number, Germany, field, duration, deadline) with a black "Apply →" button; a cursor clicks it; the card becomes the apply form: Factsheet, Parent Undertaking Letter, Last semester marksheet. File chips drop in, each shows "Checking…" then "✓ Passed all checks" / "✓ Ready to upload" in green. Hint changes to "Everything passed. You can submit."; the cursor clicks "Submit application →" and the green notice "Application received." lands and holds ~1.4s.
Sequential/interaction: yes — simulated cursor clicks + three file checks in sequence.
Audio intent: tactile and calm; clicks match the cursor, soft drops for files, one warm success accent.
Audio-coupled idea: click on Apply (~9.83s), click on Submit (beat-locked 13.11s), success at "Application received."
Transition mood: soft crossfade → Scene 4

### Scene 4 — In their words — 14.73–19.66s (4.93s)
Ink background. Two postcards (photo, passport stamp, waves postmark) slide in and fan on the right: Switzerland · Outgoing in front, Bolivia · Incoming behind. Left: label "In their words", the quote "“It made me more disciplined. I learned that I could survive anywhere alone.”" and caption "Outgoing trainee · Karunya → Switzerland". Quote holds ~3.5s.
Sequential/interaction: yes — two cards land one after the other.
Audio intent: warm; a soft card-placement sound per card.
Audio-coupled idea: card sequence.
Transition mood: soft crossfade → Scene 5 (beat-locked 19.66s)

### Scene 5 — Outro — 19.66–23.5s (3.84s)
Ink background. The white IAESTE mark scales in, "IAESTE LC Karunya" beside it, then "Work." "Experience." "Discover." appear one by one in Jost uppercase. Small label "Applications currently open." Hold, then everything fades with the music.
Sequential/interaction: three words on the beat grid.
Audio intent: resolve; one warm logo accent, music fades out.
Audio-coupled idea: logo payoff.
Transition mood: fade to black (end)

**Music mood for this video:** steady, warm, polished
**Audio summary:** a clean bed fades in under the hero, carries a few tactile clicks and drops through the apply flow, warms under the postcards, and resolves under the logo.
