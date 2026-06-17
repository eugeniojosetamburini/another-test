import { useRef } from 'react';
import { useGSAP, gsap, motion } from '../lib/motion';
import { useMotionEnabled } from '../hooks/useMotionEnabled';

const HIGHLIGHTS = [
  {
    icon: '◆',
    title: 'Concierge verified',
    desc: 'Hand-selected estates meeting our quality and service standards.',
  },
  {
    icon: '◇',
    title: 'Flexible cancellation',
    desc: 'Free cancellation up to 14 days before your arrival.',
  },
  {
    icon: '○',
    title: 'Private estate',
    desc: 'Exclusive use of the villa, pool, and terraced grounds.',
  },
];

export function ListingSummary() {
  const sectionRef = useRef<HTMLElement>(null);
  const motionEnabled = useMotionEnabled();

  useGSAP(
    () => {
      if (!motionEnabled || !sectionRef.current) return;
      gsap.from(sectionRef.current.querySelectorAll('[data-animate]'), {
        opacity: 0,
        y: 12,
        duration: motion.normal,
        ease: motion.ease,
        stagger: 0.08,
      });
    },
    { scope: sectionRef, dependencies: [motionEnabled] }
  );

  return (
    <section
      ref={sectionRef}
      id="listing"
      aria-labelledby="listing-heading"
      className="pb-10 border-b border-border"
    >
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-6 mb-10">
        <div data-animate>
          <p className="text-[10px] uppercase tracking-eyebrow text-muted-foreground mb-3">
            Entire villa · Positano, Italy
          </p>
          <h2
            id="listing-heading"
            className="font-display text-3xl lg:text-4xl tracking-tight mb-3"
          >
            Villa Serenità
          </h2>
          <p className="text-muted-foreground text-sm mb-4">
            4 bedrooms · 8 guests · Private pool · Cliffside terrace
          </p>
          <div className="flex items-center gap-2">
            <span className="font-display text-xl tracking-tight">4.97</span>
            <span className="text-sm text-muted-foreground">
              · 28 verified reviews
            </span>
          </div>
        </div>

        <div data-animate className="flex gap-3 shrink-0">
          <button
            type="button"
            className="h-10 px-5 rounded-full border border-border text-xs uppercase tracking-label font-medium hover:bg-muted transition-colors"
          >
            Share
          </button>
          <button
            type="button"
            className="h-10 px-5 rounded-full border border-border text-xs uppercase tracking-label font-medium hover:bg-muted transition-colors"
          >
            Save
          </button>
        </div>
      </div>

      <div
        data-animate
        className="rounded-3xl border border-border bg-card overflow-hidden shadow-sm"
      >
        <div className="grid sm:grid-cols-[140px_1fr] lg:grid-cols-[180px_1fr] items-center gap-6 p-6 sm:p-8 border-b border-border">
          <div className="text-center sm:text-left mx-auto sm:mx-0">
            <p className="font-display text-4xl tracking-tight leading-none mb-1">
              4.97
            </p>
            <p className="text-[10px] uppercase tracking-eyebrow text-muted-foreground">
              Verified stay
            </p>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            One of the highest-rated villas on the Amalfi Coast — praised for
            design, privacy, and concierge service.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-border">
          {HIGHLIGHTS.map((item) => (
            <div key={item.title} className="flex gap-4 p-6 sm:p-8">
              <span
                className="text-muted-foreground text-lg mt-0.5 shrink-0"
                aria-hidden="true"
              >
                {item.icon}
              </span>
              <div>
                <p className="font-medium text-sm mb-1">{item.title}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
