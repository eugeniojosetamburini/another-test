import { useLayoutEffect, useState } from 'react';

export function useMotionEnabled() {
  const [enabled, setEnabled] = useState(true);

  useLayoutEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setEnabled(!mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return enabled;
}
