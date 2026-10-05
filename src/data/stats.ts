// `value` is the number animated on screen; prefix/suffix are static.
// Global figures come from IAESTE; local figures are PLACEHOLDERS until confirmed.

export type Stat = { value: number; prefix?: string; suffix?: string; label: string; detail: string };

export const stats: Stat[] = [
  { value: 80, suffix: '+', label: 'countries', detail: 'in the IAESTE network, each exchanging internships with the others.' },
  { value: 1948, label: 'founded', detail: 'at Imperial College London, to rebuild trust between nations through work.' },
  { value: 400, suffix: 'k+', label: 'exchanges', detail: 'completed worldwide since the first trainees crossed borders.' },
  { value: 36, label: 'trainees', detail: 'sent abroad or hosted by LC Karunya in the last cycle.' }, // PLACEHOLDER
];

export const quotes = [
  {
    text: 'I arrived for a twelve-week research placement and left with a thesis topic, a job offer, and friends on three continents.',
    name: 'Outgoing trainee, 2025', // PLACEHOLDER
    role: 'Electronics & Communication',
  },
  {
    text: 'The committee met me at midnight, fed me dosa at one a.m., and never stopped looking out for me.',
    name: 'Incoming trainee, 2025', // PLACEHOLDER
    role: 'Mechanical Engineering, Germany',
  },
];
