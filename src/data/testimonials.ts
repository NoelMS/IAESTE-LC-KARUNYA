// Student stories for /testimonials and the home page "In their words" section.
//
// To add a story:
// 1. Put the full video in public/testimonials/ (MP4, under 25 MB: Cloudflare's per-file limit).
//    Optional: a short silent clip for hover previews (see the existing *-preview.mp4 files).
// 2. Put a cover photo in src/assets/stories/ and import it below.
// 3. Add an entry. The first published story is the featured one.
//
// Entries with `draft: true` appear only while developing locally (npm run dev), never on the live site.
import type { ImageMetadata } from 'astro';
import nishitha from '../assets/stories/nishitha.jpg';
import andrea from '../assets/stories/andrea.jpg';
import festival from '../assets/stories/festival.jpg';

export type Testimonial = {
  name: string;
  course: string; // e.g. 'B.Tech Biotechnology · Final year'
  direction: 'Outgoing' | 'Incoming'; // Karunya student abroad, or international trainee at Karunya
  country: string; // host country (Outgoing) or home country (Incoming); shown on the stamp
  city?: string;
  host: string; // employer, lab or university
  year?: string;
  quote: string; // pull quote in their own words
  story: string; // a short paragraph shown next to the video
  poster: ImageMetadata;
  video?: string; // full video, e.g. '/testimonials/asha.mp4'
  preview?: string; // short silent clip for hover previews
  draft?: boolean;
};

const all: Testimonial[] = [
  {
    name: 'Nishitha Wilfred',
    course: 'B.Tech Biotechnology · Final year',
    direction: 'Outgoing',
    country: 'Switzerland',
    host: 'Quality-control lab, chemical analyst intern',
    quote: 'It made me more disciplined. I learned that I could survive anywhere alone.',
    story:
      'Nishitha was in her final year of B.Tech Biotechnology when she sent in her documents for an IAESTE offer, and ended up working as a chemical analyst intern in a quality-control lab in Switzerland. Outside the lab there was Swiss fondue and three hikes, once in the snow and the rest in autumn. Her advice for the next trainee: “You have to enjoy it when it lasts.”',
    poster: nishitha,
    video: '/testimonials/nishitha.mp4',
    preview: '/testimonials/nishitha-preview.mp4',
  },
  {
    name: 'Andrea Mikayla',
    course: 'Incoming trainee from Bolivia',
    direction: 'Incoming',
    country: 'Bolivia',
    host: 'IAESTE LC Karunya, Coimbatore',
    quote: 'It’s a big, big opportunity to meet a new country and a new culture. Indian people are really nice and really friendly.',
    story:
      'Andrea came from Bolivia for her internship with LC Karunya. Her first shock was the language: “Your alphabet is completely different.” Her favourite memory is a walk through the rice fields with fellow interns and IAESTE members on a perfect-weather day, when everyone was happy and at peace. “Even people who never know me help me without any problem.” She signs off with nandri, shukriya and gracias.',
    poster: andrea,
    video: '/testimonials/andrea.mp4',
    preview: '/testimonials/andrea-preview.mp4',
  },
];

export const testimonials = all.filter((t) => !t.draft || import.meta.env.DEV);

/** "Karunya → Switzerland" or "Bolivia → Karunya", plus the year when known. */
export const route = (t: Testimonial) =>
  (t.direction === 'Outgoing' ? `Karunya → ${t.city ? `${t.city}, ` : ''}${t.country}` : `${t.country} → Karunya`) + (t.year ? ` · ${t.year}` : '');

/** Highlight reel: plays silently behind the Testimonials page title, and with sound on request. */
export const highlight = {
  title: 'A year of exchange',
  year: '2025',
  caption: 'International trainees and Karunya members celebrating together on campus.',
  // New file names whenever a video is re-encoded: browsers cache by name and would keep showing the old one.
  video: '/testimonials/highlights-2025-hd.mp4',
  loop: '/testimonials/highlights-loop-hd.mp4',
  poster: festival,
};
