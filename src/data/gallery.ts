import type { ImageMetadata } from 'astro';
import culture from '../assets/work-culture.jpg';
import inCard from '../assets/incoming/incominCard.jpeg';
import in1 from '../assets/incoming/in1.jpeg';
import in2 from '../assets/incoming/in2.jpeg';
import in3 from '../assets/incoming/in3.jpeg';
import ooty from '../assets/gallery/gallery-ooty.jpg';
import og1 from '../assets/og-gallery/og1.jpeg';
import og2 from '../assets/og-gallery/og2.jpeg';
import og3 from '../assets/og-gallery/og3.jpeg';
import og4 from '../assets/og-gallery/og4.jpeg';
import og5 from '../assets/og-gallery/og5.jpeg';
import og6 from '../assets/og-gallery/og6.jpeg';
import og7 from '../assets/og-gallery/og7.jpeg';
import og8 from '../assets/og-gallery/og8.jpeg';
import og9 from '../assets/og-gallery/og9.jpeg';
import og10 from '../assets/og-gallery/og10.jpeg';
import ev1 from '../assets/events/WhatsApp Image 2026-10-22 at 22.36.37.jpeg';
import ev2 from '../assets/events/WhatsApp Image 2026-10-22 at 22.36.36.jpeg';

// To add a photo: drop it in src/assets/, import it above, add an entry below.
// The first photo of each category is that film's cover in the gallery loop.
// Culture still uses PLACEHOLDER images.

export const categories = ['Outgoing', 'Incoming', 'Events', 'Culture'] as const;
export type Category = (typeof categories)[number];

export const blurbs: Record<Category, string> = {
  Outgoing: 'Karunya students on paid technical placements abroad: labs, plants and sites across the IAESTE network.',
  Incoming: 'Trainees from around the world hosted in Coimbatore, from arrival day to their last week on campus.',
  Events: 'Conferences, workshops and the committee moments that keep the exchange running.',
  Culture: 'Dinners, trips and weekends away. The part of the exchange nobody forgets.',
};

export type Photo = { src: ImageMetadata; alt: string; title: string; place: string; year: string; category: Category };

export const photos: Photo[] = [
  // Events — place/year to confirm.
  { src: ev1, alt: 'Karunya committee members in formal suits with conference badges, posing together at night.', title: 'Conference night', place: 'India', year: '2026', category: 'Events' },
  { src: ev2, alt: 'A group selfie of smiling committee members dressed up for an evening event.', title: 'Committee night out', place: 'India', year: '2026', category: 'Events' },
  { src: ooty, alt: 'Students hiking through misty tea plantations.', title: 'Weekend in the Nilgiris', place: 'Ooty, India', year: '2025', category: 'Culture' },
  // Incoming — year to confirm.
  { src: in2, alt: 'International trainees and Karunya committee members gathered under a pavilion on campus.', title: 'Welcome to Karunya', place: 'Karunya campus', year: '2026', category: 'Incoming' },
  { src: inCard, alt: 'International trainees taking a selfie together over a meal at a restaurant.', title: 'Dinner out', place: 'Coimbatore', year: '2026', category: 'Incoming' },
  { src: in1, alt: 'A group of international trainees in front of the Sandunes sign.', title: 'Weekend outing', place: 'South India', year: '2026', category: 'Incoming' },
  { src: in3, alt: 'International trainees lined up together on a beach.', title: 'Beach day', place: 'South India', year: '2026', category: 'Incoming' },
  { src: culture, alt: 'Students sharing a meal on banana leaves at night.', title: 'Welcome dinner', place: 'Coimbatore', year: '2025', category: 'Culture' },
  // Outgoing — place/year to confirm.
  { src: og1, alt: 'A Karunya trainee smiling among host students around a classroom table.', title: 'Classroom exchange', place: 'Vietnam', year: '2025', category: 'Outgoing' },
  { src: og2, alt: 'Two students photographing a table of traditional sweets at a cultural session.', title: 'Tasting session', place: 'Vietnam', year: '2025', category: 'Outgoing' },
  { src: og3, alt: 'A Karunya trainee practising Chinese calligraphy with host students.', title: 'Calligraphy workshop', place: 'Vietnam', year: '2025', category: 'Outgoing' },
  { src: og4, alt: 'A group of international trainees beneath a space station model at a science exhibit.', title: 'Space exhibit visit', place: 'Abroad', year: '2025', category: 'Outgoing' },
  { src: og5, alt: 'International trainees raising bowling balls at a bowling alley.', title: 'Bowling night', place: 'Abroad', year: '2025', category: 'Outgoing' },
  { src: og6, alt: 'A Karunya trainee in front of the Belfry of Bruges.', title: 'Belfry of Bruges', place: 'Bruges, Belgium', year: '2025', category: 'Outgoing' },
  { src: og7, alt: 'A Karunya trainee leaning on the river wall by Charles Bridge at sunset.', title: 'Charles Bridge', place: 'Prague, Czechia', year: '2025', category: 'Outgoing' },
  { src: og8, alt: 'An IAESTE India trainee holding his certificate beside his project poster at the IAESTE UAE showcase.', title: 'Skills Beyond Borders', place: 'Sharjah, UAE', year: '2025', category: 'Outgoing' },
  { src: og9, alt: 'A Karunya trainee smiling on a grand marble staircase.', title: 'Marble staircase', place: 'Abroad', year: '2025', category: 'Outgoing' },
  { src: og10, alt: 'A Karunya trainee in front of the Three Eagles monument under a cloudy sky.', title: 'Three Eagles monument', place: 'Szczecin, Poland', year: '2025', category: 'Outgoing' },
];
