import type { ImageMetadata } from 'astro';
import host from '../assets/work-host.jpg';
import culture from '../assets/work-culture.jpg';
import campus from '../assets/campus.jpg';
import conference from '../assets/gallery/gallery-conference.jpg';
import ooty from '../assets/gallery/gallery-ooty.jpg';
import workshop from '../assets/gallery/gallery-workshop.jpg';
import og1 from '../assets/og-gallery/og1.jpeg';
import og2 from '../assets/og-gallery/og2.jpeg';
import og3 from '../assets/og-gallery/og3.jpeg';
import og4 from '../assets/og-gallery/og4.jpeg';
import og5 from '../assets/og-gallery/og5.jpeg';
import og6 from '../assets/og-gallery/og6.jpeg';

// To add a photo: drop it in src/assets/, import it above, add an entry below.
// The first photo of each category is that film's cover in the gallery loop.
// Incoming, Events and Culture still use PLACEHOLDER images.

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
  { src: conference, alt: 'International students holding national flags on conference steps.', title: 'Annual Conference', place: 'Europe', year: '2026', category: 'Events' },
  { src: ooty, alt: 'Students hiking through misty tea plantations.', title: 'Weekend in the Nilgiris', place: 'Ooty, India', year: '2025', category: 'Culture' },
  { src: host, alt: 'Committee members welcoming a trainee at the airport.', title: 'Arrival day', place: 'Coimbatore', year: '2026', category: 'Incoming' },
  { src: workshop, alt: 'A speaker presenting to students in a seminar room.', title: 'Career readiness workshop', place: 'Karunya', year: '2026', category: 'Events' },
  { src: culture, alt: 'Students sharing a meal on banana leaves at night.', title: 'Welcome dinner', place: 'Coimbatore', year: '2025', category: 'Culture' },
  { src: campus, alt: 'Students walking along a campus path beneath misty hills.', title: 'Home base', place: 'Karunya campus', year: '2026', category: 'Incoming' },
  // Outgoing — place/year to confirm.
  { src: og1, alt: 'A Karunya trainee smiling among host students around a classroom table.', title: 'Classroom exchange', place: 'Vietnam', year: '2025', category: 'Outgoing' },
  { src: og2, alt: 'Two students photographing a table of traditional sweets at a cultural session.', title: 'Tasting session', place: 'Vietnam', year: '2025', category: 'Outgoing' },
  { src: og3, alt: 'A Karunya trainee practising Chinese calligraphy with host students.', title: 'Calligraphy workshop', place: 'Vietnam', year: '2025', category: 'Outgoing' },
  { src: og4, alt: 'A group of international trainees beneath a space station model at a science exhibit.', title: 'Space exhibit visit', place: 'Abroad', year: '2025', category: 'Outgoing' },
  { src: og5, alt: 'International trainees raising bowling balls at a bowling alley.', title: 'Bowling night', place: 'Abroad', year: '2025', category: 'Outgoing' },
  { src: og6, alt: 'A Karunya trainee in front of the Belfry of Bruges.', title: 'Belfry of Bruges', place: 'Bruges, Belgium', year: '2025', category: 'Outgoing' },
];
