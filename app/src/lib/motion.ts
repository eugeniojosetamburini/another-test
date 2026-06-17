import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

export const motion = {
  fast: 0.2,
  normal: 0.35,
  slow: 0.5,
  ease: 'power2.out',
  easeIn: 'power2.in',
} as const;

export { gsap, useGSAP };
