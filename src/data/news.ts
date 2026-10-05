// Newest first. `href` may point to an external article or a PDF in /public.
// PLACEHOLDER entries — replace with real announcements.

export type Post = { title: string; date: string; category: string; href: string };

export const news: Post[] = [
  { title: 'Applications for the 2027 exchange cycle open in October', date: '2026-09-18', category: 'Announcement', href: '/get-involved' },
  { title: 'Hosting our largest summer cohort of international trainees', date: '2026-08-02', category: 'Story', href: '/impact' },
  { title: 'Five things we wish we knew before our first internship abroad', date: '2026-06-21', category: 'Guide', href: '/resources' },
  { title: 'New research partnership with regional manufacturing firms', date: '2026-04-10', category: 'Partnerships', href: '/programs/industry-partnerships' },
];

export const guides = [
  { title: 'How the IAESTE exchange works', href: 'https://iaeste.org/students' },
  { title: 'Eligibility & application checklist', href: '/get-involved' },
  { title: 'Hosting a trainee: guide for employers', href: 'https://iaeste.org/employers' },
];

export const faqs = [
  { q: 'Who can apply?', a: 'Full-time Karunya students in engineering, science, applied arts or architecture, typically from the second year onwards.' },
  { q: 'Are internships paid?', a: 'Yes. Every IAESTE offer includes a stipend from the host employer that covers living costs for the duration.' },
  { q: 'How long does an internship last?', a: 'Most summer placements run 6–12 weeks. Long-term placements can last up to a year.' },
  { q: 'What does it cost?', a: 'A small membership and processing fee, plus travel and visa costs. The committee shares exact figures each cycle.' },
];
