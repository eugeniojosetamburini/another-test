import { useRef, useState, type RefObject } from 'react';
import { useGSAP, gsap, motion } from '../lib/motion';
import { useMotionEnabled } from '../hooks/useMotionEnabled';
import { BookingWidget } from '../components/BookingWidget';
import { ListingSummary } from '../components/ListingSummary';
import { PhotoGallery } from '../components/PhotoGallery';
import { GuestReviews } from '../components/GuestReviews';
import { ExpertiseItem } from '../components/ExpertiseItem';
import { SimilarStays } from '../components/SimilarStays';

const ANCHORS = ['Villa', 'Gallery', 'Experience', 'Reviews'];

const FEATURES = [
  {
    image: '/assets/interior-lounge.png',
    alt: 'Luxury lounge with fireplace and designer furniture',
  },
  {
    image: '/assets/bedroom-suite.png',
    alt: 'Master suite with sea views and linen bedding',
  },
  {
    image: '/assets/hero-coastal.png',
    alt: 'Cliffside terrace overlooking the Mediterranean',
  },
  {
    image: '/assets/aerial-estate.png',
    alt: 'Aerial view of the villa and terraced grounds',
  },
];

const EXPERTISE = [
  {
    title: 'Private dining',
    desc: 'Michelin-trained chef for in-villa service, market sourcing, and wine pairings from the estate cellar.',
    image: '/assets/interior-lounge.png',
  },
  {
    title: 'Wellness & spa',
    desc: 'In-house treatment room, sauna, and cold plunge — or arrange a private practitioner at your schedule.',
    image: '/assets/bedroom-suite.png',
  },
  {
    title: 'Coastal experiences',
    desc: 'Yacht charters, hidden cove picnics, and sommelier-led tours across the Amalfi and Cilento coasts.',
    image: '/assets/aerial-estate.png',
  },
];

function usePressScale(ref: RefObject<HTMLElement | null>) {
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

export function BookingPage() {
  const [expandedIdx, setExpandedIdx] = useState(0);
  const [selectedFeature, setSelectedFeature] = useState(0);
  const pageRef = useRef<HTMLDivElement>(null);
  const heroImageRef = useRef<HTMLDivElement>(null);
  const footerCtaRef = useRef<HTMLButtonElement>(null);
  const headerCtaRef = useRef<HTMLButtonElement>(null);
  const motionEnabled = useMotionEnabled();

  const footerPress = usePressScale(footerCtaRef);
  const headerPress = usePressScale(headerCtaRef);

  useGSAP(
    () => {
      if (!motionEnabled || !heroImageRef.current) return;
      gsap.from(heroImageRef.current, {
        opacity: 0,
        y: 16,
        duration: motion.slow,
        ease: motion.ease,
        delay: 0.1,
      });
    },
    { scope: pageRef, dependencies: [motionEnabled] }
  );

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div ref={pageRef} className="min-h-screen w-full bg-background">
      <header className="sticky top-0 z-30 bg-background/85 backdrop-blur-md border-b border-border">
        <div className="max-w-6xl mx-auto px-8 h-16 flex items-center justify-between">
          <span className="font-display text-xl tracking-tight">Vered</span>
          <nav className="hidden md:flex gap-8" aria-label="Section navigation">
            {ANCHORS.map((a) => (
              <button
                key={a}
                type="button"
                onClick={() =>
                  scrollTo(
                    a === 'Villa'
                      ? 'hero'
                      : a === 'Gallery'
                        ? 'photos'
                        : a === 'Experience'
                          ? 'experience'
                          : 'reviews'
                  )
                }
                className="text-xs uppercase tracking-label font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                {a}
              </button>
            ))}
          </nav>
          <button
            ref={headerCtaRef}
            type="button"
            onClick={() => scrollTo('hero')}
            className="h-9 px-5 rounded-full bg-primary text-primary-foreground text-xs uppercase tracking-label font-medium transition-colors"
            {...headerPress}
          >
            Reserve
          </button>
        </div>
      </header>

      <section id="hero" className="max-w-6xl mx-auto px-8 pt-12 pb-20">
        <div className="grid lg:grid-cols-2 gap-16 items-stretch">
          <div className="flex flex-col">
            <p className="text-[10px] uppercase tracking-eyebrow text-muted-foreground mb-4">
              Verified stay · Amalfi Coast
            </p>
            <h1 className="font-display text-5xl lg:text-6xl leading-[1.05] tracking-tight mb-8">
              Vision — <em className="italic font-normal">Precision</em>
            </h1>
            <p className="text-muted-foreground leading-relaxed max-w-md mb-12">
              Villa Serenità is a curated cliffside estate where architectural
              restraint meets the warmth of Italian hospitality. Every detail
              considered. Nothing ornamental.
            </p>

            <div className="max-w-md w-full">
              <BookingWidget />
            </div>
          </div>

          <div className="flex flex-col justify-end">
            <div
              ref={heroImageRef}
              className="rounded-[32px] overflow-hidden shadow-luxury aspect-[4/5] max-h-[640px] w-full"
            >
              <img
                src="/assets/hero-coastal.png"
                alt="Cliffside villa overlooking the Mediterranean at golden hour"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-8 pb-20">
        <div className="space-y-16">
          <ListingSummary />
          <PhotoGallery />
          <GuestReviews />
        </div>
      </section>

      <section
        id="experience"
        className="bg-[var(--color-surface-dark)] text-[var(--primary-foreground)] py-20"
      >
        <div className="max-w-6xl mx-auto px-8">
          <p className="text-[10px] uppercase tracking-eyebrow opacity-60 mb-4">
            Our expertise
          </p>
          <h2 className="font-display text-4xl tracking-tight mb-12">
            Crafted for the <em className="italic font-normal">discerning</em>{' '}
            traveler
          </h2>

          <div className="border-t border-white/10">
            {EXPERTISE.map((item, idx) => (
              <ExpertiseItem
                key={item.title}
                {...item}
                isOpen={expandedIdx === idx}
                onToggle={() => setExpandedIdx(expandedIdx === idx ? -1 : idx)}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-8 py-20">
        <div className="rounded-[32px] bg-card shadow-luxury overflow-hidden">
          <div className="grid lg:grid-cols-2">
            <div className="p-12 lg:p-16 flex flex-col justify-center text-center lg:text-left">
              <div className="mb-6">
                <p className="text-[10px] uppercase tracking-eyebrow text-muted-foreground mb-3">
                  Amenities
                </p>
                <div className="w-8 h-px bg-border mx-auto lg:mx-0" />
              </div>
              <h2 className="font-display text-3xl tracking-tight mb-6">
                Features
              </h2>
              <div className="flex gap-4 mb-6 mx-auto lg:mx-0">
                {FEATURES.map((feature, idx) => (
                  <button
                    key={feature.image}
                    type="button"
                    onClick={() => setSelectedFeature(idx)}
                    aria-label={feature.alt}
                    aria-pressed={selectedFeature === idx}
                    className={`w-24 h-24 shrink-0 rounded-2xl overflow-hidden shadow-sm transition-opacity focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                      selectedFeature === idx
                        ? 'opacity-100'
                        : 'opacity-40 hover:opacity-60'
                    }`}
                  >
                    <img
                      src={feature.image}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
              <p className="text-muted-foreground leading-relaxed max-w-sm mx-auto lg:mx-0">
                Heated infinity pool, private chef&apos;s kitchen, wine cellar,
                spa suite, and a dedicated concierge team — all included in your
                stay.
              </p>
            </div>
            <div className="h-[320px] lg:h-[480px] overflow-hidden">
              <img
                src={FEATURES[selectedFeature].image}
                alt={FEATURES[selectedFeature].alt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <SimilarStays />

      <footer className="relative bg-[var(--color-surface-dark)] text-[var(--primary-foreground)] py-24 overflow-hidden">
        <img
          src="/assets/aerial-estate.png"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative max-w-6xl mx-auto px-8 text-center">
          <h2 className="font-display text-5xl tracking-tight mb-6">
            Shape your escape into{' '}
            <em className="italic font-normal">reality</em>
          </h2>
          <p className="text-sm opacity-72 mb-10 max-w-md mx-auto">
            Concierge-verified properties. Transparent pricing. Effortless
            reservation.
          </p>
          <button
            ref={footerCtaRef}
            type="button"
            onClick={() => scrollTo('hero')}
            className="h-12 px-10 rounded-full bg-primary-foreground text-primary text-sm uppercase tracking-label font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            {...footerPress}
          >
            Begin your stay
          </button>
        </div>
      </footer>
    </div>
  );
}
