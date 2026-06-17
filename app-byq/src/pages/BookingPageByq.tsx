import { useRef } from 'react';
import { ByqHeroSplit } from '../components/byq/ByqHeroSplit';
import { ByqStickyGallery } from '../components/byq/ByqStickyGallery';
import { ByqTestimonials } from '../components/byq/ByqTestimonials';
import { ByqPropertySlider } from '../components/byq/ByqPropertySlider';
import { ListingSummary } from '../components/ListingSummary';
import { usePressScale } from '../hooks/usePressScale';

export function BookingPageByq() {
  const footerCtaRef = useRef<HTMLButtonElement>(null);
  const headerCtaRef = useRef<HTMLButtonElement>(null);
  const footerPress = usePressScale(footerCtaRef);
  const headerPress = usePressScale(headerCtaRef);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen w-full bg-background">
      <header className="sticky top-0 z-30 bg-background/85 backdrop-blur-md border-b border-border">
        <div className="max-w-6xl mx-auto px-8 h-16 flex items-center justify-between">
          <span className="font-display text-xl tracking-tight">
            Vered <span className="text-muted-foreground text-sm font-sans">· BYQ</span>
          </span>
          <nav className="hidden md:flex gap-8" aria-label="Section navigation">
            {['Villa', 'Gallery', 'Reviews', 'Stays'].map((label) => (
              <button
                key={label}
                type="button"
                onClick={() =>
                  scrollTo(
                    label === 'Villa'
                      ? 'hero'
                      : label === 'Gallery'
                        ? 'photos'
                        : label === 'Reviews'
                          ? 'reviews'
                          : 'similar-stays'
                  )
                }
                className="text-xs uppercase tracking-label font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                {label}
              </button>
            ))}
          </nav>
          <button
            ref={headerCtaRef}
            type="button"
            onClick={() => scrollTo('hero')}
            className="h-9 px-5 rounded-full bg-primary text-primary-foreground text-xs uppercase tracking-label font-medium"
            {...headerPress}
          >
            Reserve
          </button>
        </div>
      </header>

      <ByqHeroSplit />

      <section className="max-w-6xl mx-auto px-8 pb-8">
        <ListingSummary />
      </section>

      <ByqStickyGallery />
      <ByqTestimonials />
      <ByqPropertySlider />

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
            BYQ-adapted variation · Concierge-verified properties
          </p>
          <button
            ref={footerCtaRef}
            type="button"
            onClick={() => scrollTo('hero')}
            className="h-12 px-10 rounded-full bg-primary-foreground text-primary text-sm uppercase tracking-label font-medium"
            {...footerPress}
          >
            Begin your stay
          </button>
        </div>
      </footer>
    </div>
  );
}
