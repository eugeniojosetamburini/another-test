import { useRef } from 'react';
import { useGSAP, gsap, motion } from '../lib/motion';
import { useMotionEnabled } from '../hooks/useMotionEnabled';

type ExpertiseItemProps = {
  title: string;
  desc: string;
  image: string;
  isOpen: boolean;
  onToggle: () => void;
};

export function ExpertiseItem({
  title,
  desc,
  image,
  isOpen,
  onToggle,
}: ExpertiseItemProps) {
  const itemRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const motionEnabled = useMotionEnabled();

  useGSAP(
    () => {
      const panel = panelRef.current;
      if (!panel || !isOpen || !motionEnabled) return;
      gsap.from(panel, {
        opacity: 0,
        y: 10,
        duration: motion.normal,
        ease: motion.ease,
      });
    },
    { scope: itemRef, dependencies: [isOpen, motionEnabled], revertOnUpdate: true }
  );

  const handleEnter = () => {
    if (!motionEnabled) return;
    gsap.to(itemRef.current, {
      backgroundColor: 'rgba(255,255,255,0.03)',
      duration: motion.fast,
    });
  };

  const handleLeave = () => {
    if (!motionEnabled) return;
    gsap.to(itemRef.current, {
      backgroundColor: 'rgba(255,255,255,0)',
      duration: motion.fast,
    });
  };

  return (
    <div ref={itemRef} className="border-b border-white/10">
      <button
        type="button"
        onClick={onToggle}
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
        aria-expanded={isOpen}
        className="w-full flex items-center justify-between py-6 text-left group"
      >
        <span className="font-display text-2xl tracking-tight group-hover:opacity-80 transition-opacity">
          {title}
        </span>
        <span
          className="text-2xl font-light opacity-60 w-8 text-center inline-block"
          aria-hidden="true"
          style={{ transform: isOpen ? 'rotate(0deg)' : 'rotate(0deg)' }}
        >
          {isOpen ? '−' : '+'}
        </span>
      </button>
      {isOpen && (
        <div ref={panelRef} className="grid md:grid-cols-[1fr_280px] gap-8 pb-8">
          <p className="text-sm leading-relaxed opacity-72 max-w-lg">{desc}</p>
          <div className="rounded-2xl overflow-hidden aspect-video md:aspect-auto md:h-40">
            <img src={image} alt="" className="w-full h-full object-cover" />
          </div>
        </div>
      )}
    </div>
  );
}
