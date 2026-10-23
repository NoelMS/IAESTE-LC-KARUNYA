// `value` is the number animated on screen; prefix/suffix are static.
// Global figures come from IAESTE; local figures are PLACEHOLDERS until confirmed.

export type Stat = { value: number; prefix?: string; suffix?: string; label: string; detail: string };

export const stats: Stat[] = [
  { value: 80, suffix: '+', label: 'countries', detail: 'in the IAESTE network, each exchanging internships with the others.' },
  { value: 2001, label: 'founded', detail: 'IAESTE LC Karunya, connecting Karunya students with internships abroad ever since.' },
  { value: 400, suffix: 'k+', label: 'exchanges', detail: 'completed across the IAESTE network since the first trainees crossed borders.' },
  { value: 36, label: 'trainees', detail: 'sent abroad or hosted by LC Karunya in the last cycle.' }, // PLACEHOLDER
];

export const quotes = [
  {
    text: 'I arrived for a twelve-week research placement and left with a thesis topic, a job offer, and friends on three continents.',
    name: 'Outgoing trainee, 2025', // PLACEHOLDER
    role: 'Electronics & Communication',
  },
  {
    text: "Coming to India, I wasn't sure I would adapt. I'm leaving with India as my second home.",
    name: 'Incoming trainee, 2025', // PLACEHOLDER
    role: 'Mechanical Engineering, Germany',
  },
];
