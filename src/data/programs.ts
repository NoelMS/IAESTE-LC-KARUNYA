import type { ImageMetadata } from 'astro';
import incomingCard from '../assets/incoming/incominCard.jpeg';
import incomingPage from '../assets/incoming/in2.jpeg';
import cultureCard from '../assets/Culture/culturalProgrammesCard.jpeg';
import culturePage from '../assets/Culture/WhatsApp Image 2026-10-22 at 22.36.36.jpeg';
import outgoingCard from '../assets/outgoingCard.jpeg';
import outgoingPage from '../assets/ogpage/WhatsApp Image 2026-10-06 at 11.06.24.jpeg';

export type Program = {
  slug: string;
  title: string;
  year: string;
  category: string;
  summary: string;
  image: ImageMetadata;
  imageAlt: string;
  // Detail-page hero; falls back to `image`.
  pageImage?: ImageMetadata;
  pageImageAlt?: string;
  facts: { label: string; value: string }[];
  body: string[];
};

// Order here is the order shown on the site.
export const programs: Program[] = [
  {
    slug: 'outgoing-internships',
    title: 'Outgoing Internships',
    year: '2026',
    category: 'Exchange',
    summary: 'Paid technical internships abroad for Karunya students, in industry, research labs and universities.',
    image: outgoingCard,
    imageAlt: 'A Karunya trainee smiling on a bridge above Český Krumlov, with the castle tower behind her.',
    pageImage: outgoingPage,
    pageImageAlt: 'Karunya trainees with students and hosts at a university event in Vietnam.',
    facts: [
      { label: 'Duration', value: '6 weeks – 12 months' },
      { label: 'Open to', value: 'Engineering, science & architecture students' },
      { label: 'Applications', value: 'Currently open' },
    ],
    body: [
      'Every year IAESTE members around the world exchange internship offers. Each offer is a real, paid position created by an employer who wants to host a foreign trainee.',
      'We help Karunya students find the offers that match their field, prepare their applications, and support them through nomination, visas and arrival.',
      'Trainees receive a stipend that covers living costs in the host country, so the experience is decided by merit rather than means.',
    ],
  },
  {
    slug: 'incoming-trainees',
    title: 'Incoming Trainees',
    year: '2026',
    category: 'Hosting',
    summary: 'We welcome international students to Coimbatore and support them from arrival to departure.',
    image: incomingCard,
    imageAlt: 'International trainees taking a selfie together over a meal at a restaurant.',
    pageImage: incomingPage,
    pageImageAlt: 'A large group of international trainees and Karunya committee members under a pavilion on campus.',
    facts: [
      { label: 'Host city', value: 'Coimbatore, Tamil Nadu' },
      { label: 'Support', value: 'Pickup, housing, onboarding' },
      { label: 'Season', value: 'Year-round, peak May – August' },
    ],
    body: [
      'An exchange only works in both directions. For every offer our partners create, a student from another country gets to live and work in South India.',
      'Committee members meet trainees at the airport, arrange accommodation, and stay their first point of contact throughout the internship.',
    ],
  },
  {
    slug: 'cultural-programme',
    title: 'Cultural Programme',
    year: '2025',
    category: 'Community',
    summary: 'Weekend trips, shared meals and city nights that make a work placement feel like home.',
    image: cultureCard,
    imageAlt: 'Karunya committee members in traditional Indian clothes posing together at a cultural evening.',
    pageImage: culturePage,
    pageImageAlt: 'A group selfie of smiling committee members dressed up for a cultural night.',
    facts: [
      { label: 'Format', value: 'Events' },
      { label: 'Open to', value: 'Interns' },
      { label: 'Highlights', value: 'Ooty, Onam, local cuisine' },
    ],
    body: [
      'The internship is the reason trainees come. The people are the reason they remember it.',
      'Our cultural programme pairs every trainee with local members and fills weekends with trips to various cultural places, festivals and meals across the city.',
    ],
  },
];
