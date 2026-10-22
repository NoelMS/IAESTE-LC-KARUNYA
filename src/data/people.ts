// Replace with the current committee each academic year.
// To add a portrait: put the photo in src/assets/people/, import it here and set `image`.
// e.g. import noel from '../assets/people/noel.jpg';  →  { name: 'Noel Mathew Sajan', role: 'President', image: noel }
import type { ImageMetadata } from 'astro';

export type Person = { name: string; role: string; dept?: string; image?: ImageMetadata };

export const teams: { title: string; members: Person[] }[] = [
  {
    title: 'Faculty',
    members: [{ name: 'Dinesh Peter', role: 'Faculty Coordinator' }],
  },
  {
    title: 'Board Members',
    members: [
      { name: 'Noel Mathew Sajan', role: 'President' },
      { name: 'Jashen Bright', role: 'Head Exchange' },
      { name: 'Joshua Kumar', role: 'Head IR-HR' },
      { name: 'Roshan Immanuel', role: 'Head IT-DA' },
      { name: 'Alan Ninan Thomas', role: 'Head Outgoing Exchange' },
      { name: 'Adin Vivaan Vincent', role: 'Head Incoming Exchange' },
      { name: 'Raghav Ganapathy', role: 'Head PR' },
      { name: 'Arwin Reddy', role: 'Head Finance' },
      { name: 'Anaswara MC', role: 'Head Administration' },
      { name: 'Jeet John', role: 'Head Corporate and CMA' },
    ],
  },
];
