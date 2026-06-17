import { useEffect, useRef, useState } from 'react';
import { BookingWidget } from '../BookingWidget';

export function ByqHeroSplit() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [imageVisible, setImageVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          setTimeout(() => setImageVisible(true), 150);
          obs.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="max-w-6xl mx-auto px-8 pt-12 pb-20"
    >
      <div className="grid lg:grid-cols-2 gap-16 items-stretch min-h-[70vh]">
        <div className="flex flex-col justify-between gap-12">
          <div
            className={`transition-all duration-700 ease-out ${
              visible ? 'opacity-100 blur-0' : 'opacity-0 blur-sm'
            }`}
          >
            <p className="inline-block text-[10px] uppercase tracking-eyebrow text-muted-foreground mb-4 px-2 py-1 rounded-full bg-muted">
              Verified stay · Amalfi Coast
            </p>
            <h1 className="font-display text-5xl lg:text-6xl leading-[1.05] tracking-tight mb-8">
              Vision — <em className="italic font-normal">Precision</em>
            </h1>
            <p className="text-muted-foreground leading-relaxed max-w-md">
              Villa Serenità is a curated cliffside estate where architectural
              restraint meets the warmth of Italian hospitality.
            </p>
          </div>

          <div
            className={`max-w-md w-full transition-all duration-700 delay-150 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <BookingWidget />
          </div>
        </div>

        <div
          className={`relative rounded-[32px] overflow-hidden shadow-luxury aspect-[4/5] max-h-[640px] transition-all duration-700 ${
            imageVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src="/assets/hero-coastal.png"
            alt="Cliffside villa overlooking the Mediterranean at golden hour"
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-0 right-0 pt-2 pl-2 rounded-tl-3xl bg-background">
            <div className="rounded-2xl bg-card p-4 shadow-sm max-w-[280px]">
              <p className="text-sm font-medium mb-2">
                Concierge-verified cliffside estate
              </p>
              <p className="text-[10px] uppercase tracking-eyebrow text-muted-foreground">
                Featured stay
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
