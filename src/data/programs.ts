import type { ImageMetadata } from 'astro';
import incomingCard from '../assets/incoming/incominCard.jpeg';
import incomingPage from '../assets/incoming/in2.jpeg';
import culture from '../assets/work-culture.jpg';
import site from '../assets/work-site.jpg';
import campus from '../assets/campus.jpg';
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
    slug: 'industry-partnerships',
    title: 'Industry Partnerships',
    year: '2025',
    category: 'Partnerships',
    summary: 'We work with companies and labs in the region to create internships for international students.',
    image: site,
    imageAlt: 'A trainee and a senior engineer reviewing drawings on a construction site.',
    facts: [
      { label: 'Partners', value: 'Industry, research, academia' },
      { label: 'Cost to host', value: 'Trainee stipend only' },
      { label: 'Commitment', value: 'From 6 weeks' },
    ],
    body: [
      'Hosting a trainee gives an organization motivated, pre-screened talent and a direct line to a global network of universities.',
      'We handle the selection, paperwork and logistics. Partners define the role and supervise the work.',
    ],
  },
  {
    slug: 'cultural-programme',
    title: 'Cultural Programme',
    year: '2025',
    category: 'Community',
    summary: 'Weekend trips, shared meals and city nights that make a work placement feel like home.',
    image: culture,
    imageAlt: 'International and Indian students sharing a meal on banana leaves at night.',
    facts: [
      { label: 'Format', value: 'Weekly events & trips' },
      { label: 'Open to', value: 'Trainees and members' },
      { label: 'Highlights', value: 'Ooty, Pongal, local cuisine' },
    ],
    body: [
      'The internship is the reason trainees come. The people are the reason they remember it.',
      'Our cultural programme pairs every trainee with local members and fills weekends with trips to the Nilgiris, festivals and meals across the city.',
    ],
  },
  {
    slug: 'career-readiness',
    title: 'Career Readiness',
    year: '2025',
    category: 'Education',
    summary: 'Workshops on CVs, interviews and working across cultures, open to every Karunya student.',
    image: campus,
    imageAlt: 'Students walking along a tree-lined campus path beneath misty hills.',
    facts: [
      { label: 'Format', value: 'Workshops & mentoring' },
      { label: 'Open to', value: 'All Karunya students' },
      { label: 'Frequency', value: 'Monthly during term' },
    ],
    body: [
      'Many students are ready for an international internship long before they believe they are. Our workshops close that gap.',
      'Alumni who have completed exchanges run sessions on applications, technical interviews and adapting to a new workplace.',
    ],
  },
];
