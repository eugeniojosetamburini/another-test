import { useEffect, useRef, useState } from 'react';

const SLIDES = [
  {
    quote:
      'The villa exceeded every expectation — design, privacy, and the concierge team made it effortless.',
    author: 'Elena M.',
    location: 'London',
    image: '/assets/interior-lounge.png',
  },
  {
    quote:
      'We have stayed at many Amalfi properties. Villa Serenità is in a class of its own.',
    author: 'James & Sarah K.',
    location: 'New York',
    image: '/assets/bedroom-suite.png',
  },
  {
    quote:
      'Every detail considered. Nothing ornamental — exactly as promised.',
    author: 'Marcus T.',
    location: 'Zurich',
    image: '/assets/aerial-estate.png',
  },
];

export function ByqTestimonials() {
  const [index, setIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const slide = SLIDES[index];

  return (
    <section
      ref={sectionRef}
      id="reviews"
      className="relative py-24 overflow-hidden"
    >
      <img
        src={slide.image}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/55 backdrop-blur-[2px]" />

      <div
        className={`relative max-w-6xl mx-auto px-8 grid lg:grid-cols-[1fr_auto] gap-12 items-end transition-all duration-700 ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        <div>
          <p className="text-[10px] uppercase tracking-eyebrow text-white/60 mb-6">
            Guest reviews
          </p>
          <blockquote className="font-display text-3xl lg:text-4xl leading-snug tracking-tight text-white max-w-2xl">
            &ldquo;{slide.quote}&rdquo;
          </blockquote>
          <p className="mt-6 text-sm text-white/70">
            {slide.author} · {slide.location}
          </p>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() =>
              setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length)
            }
            className="w-10 h-10 rounded-full border border-white/30 text-white hover:bg-white/10 transition-colors"
            aria-label="Previous review"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => setIndex((i) => (i + 1) % SLIDES.length)}
            className="w-10 h-10 rounded-full border border-white/30 text-white hover:bg-white/10 transition-colors"
            aria-label="Next review"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
}
