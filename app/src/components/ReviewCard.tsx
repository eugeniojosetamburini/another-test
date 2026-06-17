import { useRef } from 'react';
import { gsap, motion } from '../lib/motion';
import { useMotionEnabled } from '../hooks/useMotionEnabled';

type ReviewCardProps = {
  name: string;
  text: string;
  rating: number;
};

export function ReviewCard({ name, text, rating }: ReviewCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const motionEnabled = useMotionEnabled();

  const handleEnter = () => {
    if (!motionEnabled || !cardRef.current) return;
    gsap.to(cardRef.current, {
      y: -3,
      boxShadow: '0 8px 24px rgba(26, 26, 26, 0.08)',
      duration: motion.fast,
      ease: motion.ease,
    });
  };

  const handleLeave = () => {
    if (!motionEnabled || !cardRef.current) return;
    gsap.to(cardRef.current, {
      y: 0,
      boxShadow: '0 2px 8px rgba(26, 26, 26, 0.04)',
      duration: motion.fast,
      ease: motion.ease,
    });
  };

  return (
    <article
      ref={cardRef}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className="rounded-2xl bg-card p-6 shadow-sm"
    >
      <div
        className="flex items-center gap-1 mb-3"
        aria-label={`${rating} out of 5 stars`}
      >
        {Array.from({ length: rating }).map((_, i) => (
          <span key={i} className="text-accent text-sm">
            ★
          </span>
        ))}
      </div>
      <p className="text-sm leading-relaxed mb-4">&ldquo;{text}&rdquo;</p>
      <p className="text-xs uppercase tracking-label text-muted-foreground">
        {name}
      </p>
    </article>
  );
}
