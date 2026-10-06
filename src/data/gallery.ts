import type { ImageMetadata } from 'astro';
import hero from '../assets/hero.jpg';
import lab from '../assets/work-lab.jpg';
import host from '../assets/work-host.jpg';
import culture from '../assets/work-culture.jpg';
import site from '../assets/work-site.jpg';
import campus from '../assets/campus.jpg';
import conference from '../assets/gallery/gallery-conference.jpg';
import ooty from '../assets/gallery/gallery-ooty.jpg';
import workshop from '../assets/gallery/gallery-workshop.jpg';
import factory from '../assets/gallery/gallery-factory.jpg';
import og1 from '../assets/og-gallery/og1.jpeg';
import og2 from '../assets/og-gallery/og2.jpeg';
import og3 from '../assets/og-gallery/og3.jpeg';

// To add a photo: drop it in src/assets/gallery/, import it above, add an entry below.
// PLACEHOLDER images — replace with real IAESTE LC Karunya photos.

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
  { src: lab, alt: 'An intern working at an optics bench in a research lab.', title: 'Optics lab placement', place: 'Germany', year: '2026', category: 'Outgoing' },
  { src: ooty, alt: 'Students hiking through misty tea plantations.', title: 'Weekend in the Nilgiris', place: 'Ooty, India', year: '2025', category: 'Culture' },
  { src: host, alt: 'Committee members welcoming a trainee at the airport.', title: 'Arrival day', place: 'Coimbatore', year: '2026', category: 'Incoming' },
  { src: factory, alt: 'A trainee with a tablet beside a robotic assembly arm.', title: 'Automotive plant', place: 'Germany', year: '2025', category: 'Outgoing' },
  { src: workshop, alt: 'A speaker presenting to students in a seminar room.', title: 'Career readiness workshop', place: 'Karunya', year: '2026', category: 'Events' },
  { src: culture, alt: 'Students sharing a meal on banana leaves at night.', title: 'Welcome dinner', place: 'Coimbatore', year: '2025', category: 'Culture' },
  { src: site, alt: 'A trainee and an engineer reviewing drawings on site.', title: 'Bridge construction', place: 'Norway', year: '2025', category: 'Outgoing' },
  { src: campus, alt: 'Students walking along a campus path beneath misty hills.', title: 'Home base', place: 'Karunya campus', year: '2026', category: 'Incoming' },
  { src: hero, alt: 'A student with a backpack on a European street at dawn.', title: 'First morning abroad', place: 'Budapest', year: '2025', category: 'Outgoing' },
  // Real photos come after the placeholders so the Outgoing film cover (first photo) stays unchanged. Place/year to confirm.
  { src: og1, alt: 'A Karunya trainee smiling among host students around a classroom table.', title: 'Classroom exchange', place: 'Vietnam', year: '2025', category: 'Outgoing' },
  { src: og2, alt: 'Two students photographing a table of traditional sweets at a cultural session.', title: 'Tasting session', place: 'Vietnam', year: '2025', category: 'Outgoing' },
  { src: og3, alt: 'A Karunya trainee practising Chinese calligraphy with host students.', title: 'Calligraphy workshop', place: 'Vietnam', year: '2025', category: 'Outgoing' },
];
