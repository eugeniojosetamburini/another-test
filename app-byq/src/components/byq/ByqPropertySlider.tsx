import { useEffect, useRef, useState } from 'react';

type PropertySlide = {
  id: string;
  category: string;
  name: string;
  price: string;
  location: string;
  bedrooms: string;
  guests: string;
  images: string[];
};

const SLIDES: PropertySlide[] = [
  {
    id: 'positano',
    category: 'Vered verified',
    name: 'Villa Azzurra',
    price: '€2,800 / night',
    location: 'Positano, Italy',
    bedrooms: '4',
    guests: '8',
    images: ['/assets/hero-coastal.png', '/assets/aerial-estate.png'],
  },
  {
    id: 'ravello',
    category: 'Vered verified',
    name: 'Casa del Mare',
    price: '€3,200 / night',
    location: 'Ravello, Italy',
    bedrooms: '5',
    guests: '10',
    images: ['/assets/aerial-estate.png', '/assets/interior-lounge.png'],
  },
  {
    id: 'amalfi',
    category: 'Vered verified',
    name: 'Palazzo Bianco',
    price: '€2,400 / night',
    location: 'Amalfi, Italy',
    bedrooms: '3',
    guests: '6',
    images: ['/assets/interior-lounge.png', '/assets/bedroom-suite.png'],
  },
  {
    id: 'praiano',
    category: 'Vered verified',
    name: 'Villa Monti',
    price: '€1,950 / night',
    location: 'Praiano, Italy',
    bedrooms: '4',
    guests: '8',
    images: ['/assets/bedroom-suite.png', '/assets/courtyard-bw.png'],
  },
];

function PropertyCard({ slide }: { slide: PropertySlide }) {
  const [imgIndex, setImgIndex] = useState(0);
  const [hovered, setHovered] = useState(false);

  return (
    <article
      className="group relative shrink-0 w-[min(100%,380px)] overflow-hidden rounded-2xl bg-[#141414]"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative h-[360px] overflow-hidden">
        <span className="absolute top-3 left-3 z-10 rounded-full bg-black/40 backdrop-blur-md px-3 py-1 text-[10px] uppercase tracking-label text-white">
          {slide.category}
        </span>

        {slide.images.map((src, i) => (
          <img
            key={src}
            src={src}
            alt=""
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
              i === imgIndex ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}

        <button
          type="button"
          onClick={() =>
            setImgIndex(
              (i) => (i - 1 + slide.images.length) % slide.images.length
            )
          }
          className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white/90 flex items-center justify-center transition-opacity"
          style={{ opacity: hovered ? 1 : 0 }}
          aria-label="Previous photo"
        >
          ‹
        </button>
        <button
          type="button"
          onClick={() => setImgIndex((i) => (i + 1) % slide.images.length)}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white/90 flex items-center justify-center transition-opacity"
          style={{ opacity: hovered ? 1 : 0 }}
          aria-label="Next photo"
        >
          ›
        </button>

        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/80 to-transparent pointer-events-none" />
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
        <div className="flex gap-4 text-[10px] uppercase tracking-label mb-2 opacity-80">
          <span>{slide.bedrooms} bedrooms</span>
          <span>{slide.guests} guests</span>
        </div>
        <h3 className="font-display text-2xl tracking-tight mb-1">
          {slide.name}
        </h3>
        <p className="text-sm opacity-80">
          {slide.price} · {slide.location}
        </p>
        <p
          className="text-sm underline mt-2 overflow-hidden transition-all duration-300"
          style={{ maxHeight: hovered ? '24px' : '0' }}
        >
          View stay
        </p>
      </div>
    </article>
  );
}

export function ByqPropertySlider() {
  const [current, setCurrent] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const [headerVisible, setHeaderVisible] = useState(false);
  const [stepPx, setStepPx] = useState(0);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHeaderVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const measure = () => {
      if (!trackRef.current?.firstElementChild) return;
      const card = trackRef.current.firstElementChild as HTMLElement;
      const gap = parseFloat(getComputedStyle(trackRef.current).gap) || 0;
      setStepPx(card.offsetWidth + gap);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  return (
    <section
      id="similar-stays"
      className="bg-[var(--color-surface-dark)] text-[var(--primary-foreground)] py-20 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-8">
        <div
          ref={headerRef}
          className={`text-center max-w-xl mx-auto mb-12 transition-all duration-700 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <p className="text-[10px] uppercase tracking-eyebrow opacity-60 mb-4">
            Curated by Vered
          </p>
          <h2 className="font-display text-4xl lg:text-5xl tracking-tight mb-6">
            You may also like these stays
          </h2>
          <button
            type="button"
            className="h-10 px-6 rounded-full bg-primary-foreground text-primary text-xs uppercase tracking-label font-medium"
          >
            Browse all
          </button>
        </div>

        <div className="relative">
          <div className="overflow-hidden">
            <div
              ref={trackRef}
              className="flex gap-6 transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${current * stepPx}px)` }}
            >
              {SLIDES.map((slide) => (
                <PropertyCard key={slide.id} slide={slide} />
              ))}
            </div>
          </div>

          <div className="flex justify-center gap-3 mt-8">
            <button
              type="button"
              onClick={() =>
                setCurrent((s) => (s - 1 + SLIDES.length) % SLIDES.length)
              }
              className="w-10 h-10 rounded-full border border-white/20 hover:bg-white/10 transition-colors"
              aria-label="Previous stays"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={() => setCurrent((s) => (s + 1) % SLIDES.length)}
              className="w-10 h-10 rounded-full border border-white/20 hover:bg-white/10 transition-colors"
              aria-label="Next stays"
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
