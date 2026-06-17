import { useRef, useState } from 'react';
import { gsap, motion } from '../lib/motion';
import { useMotionEnabled } from '../hooks/useMotionEnabled';

export type SimilarStay = {
  id: string;
  location: string;
  description: string;
  dates: string;
  price: number;
  rating: number;
  image: string;
  alt: string;
};

type SimilarStayCardProps = {
  stay: SimilarStay;
};

export function SimilarStayCard({ stay }: SimilarStayCardProps) {
  const [saved, setSaved] = useState(false);
  const cardRef = useRef<HTMLElement>(null);
  const motionEnabled = useMotionEnabled();

  const handleEnter = () => {
    if (!motionEnabled || !cardRef.current) return;
    gsap.to(cardRef.current, { y: -2, duration: motion.fast, ease: motion.ease });
  };

  const handleLeave = () => {
    if (!motionEnabled || !cardRef.current) return;
    gsap.to(cardRef.current, { y: 0, duration: motion.fast, ease: motion.ease });
  };

  const formattedPrice = stay.price.toLocaleString('en-EU');

  return (
    <article
      ref={cardRef}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className="group cursor-pointer"
    >
      <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-3">
        <img
          src={stay.image}
          alt={stay.alt}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setSaved((prev) => !prev);
          }}
          aria-label={saved ? 'Remove from saved stays' : 'Save stay'}
          aria-pressed={saved}
          className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full bg-black/20 backdrop-blur-sm transition-colors hover:bg-black/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill={saved ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="2"
            className="text-white"
            aria-hidden="true"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
        <div
          className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5"
          aria-hidden="true"
        >
          {[0, 1, 2, 3, 4].map((dot) => (
            <span
              key={dot}
              className={`w-1.5 h-1.5 rounded-full ${
                dot === 0 ? 'bg-white' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="space-y-0.5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-medium text-sm truncate">{stay.location}</h3>
          <span className="flex items-center gap-1 shrink-0 text-sm">
            <span className="text-accent text-xs" aria-hidden="true">
              ★
            </span>
            <span>{stay.rating.toFixed(2)}</span>
          </span>
        </div>
        <p className="text-sm text-muted-foreground truncate">
          {stay.description}
        </p>
        <p className="text-sm text-muted-foreground">{stay.dates}</p>
        <p className="text-sm pt-1">
          <span className="font-medium">€{formattedPrice}</span>
          <span className="text-muted-foreground"> night</span>
        </p>
      </div>
    </article>
  );
}
