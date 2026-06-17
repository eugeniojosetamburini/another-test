import { type RefObject } from 'react';
import { gsap, motion } from '../lib/motion';
import { useMotionEnabled } from './useMotionEnabled';

export function usePressScale(ref: RefObject<HTMLElement | null>) {
  const motionEnabled = useMotionEnabled();
  return {
    onPointerDown: () => {
      if (!motionEnabled || !ref.current) return;
      gsap.to(ref.current, { scale: 0.97, duration: 0.1, ease: motion.easeIn });
    },
    onPointerUp: () => {
      if (!motionEnabled || !ref.current) return;
      gsap.to(ref.current, { scale: 1, duration: 0.15, ease: motion.ease });
    },
    onPointerLeave: () => {
      if (!motionEnabled || !ref.current) return;
      gsap.to(ref.current, { scale: 1, duration: 0.15, ease: motion.ease });
    },
  };
}
