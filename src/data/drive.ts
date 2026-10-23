// Membership drive banner + boarding pass on /resources.
// To add the QR code: put the image in src/assets/drive/, import it below and set `qr`.
// Set `open: false` to hide the marquee and the pass when the drive ends.
import type { ImageMetadata } from 'astro';
import qr from '../assets/drive/qr.jpeg'; // qrfy.io short link → linktr.ee/admin_iaeste

export const drive: {
  open: boolean;
  name: string;
  flight: string;
  link?: string; // registration form; phones get a button since they can't scan their own screen
  qr?: ImageMetadata;
} = {
  open: true,
  name: 'Membership Drive ’26',
  flight: 'MD-26',
  link: 'https://linktr.ee/admin_iaeste',
  qr,
};

/** The pass shows on the live site once there's a QR code or a link; while developing it always shows. */
export const showPass = drive.open && (!!drive.qr || !!drive.link || import.meta.env.DEV);
