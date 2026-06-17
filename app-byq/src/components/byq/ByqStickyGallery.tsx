import { useEffect, useRef, useState } from 'react';

const GALLERY = [
  { src: '/assets/hero-coastal.png', alt: 'Cliffside terrace at golden hour' },
  { src: '/assets/interior-lounge.png', alt: 'Lounge with fireplace' },
  { src: '/assets/bedroom-suite.png', alt: 'Master suite' },
  { src: '/assets/aerial-estate.png', alt: 'Aerial view of the estate' },
  { src: '/assets/courtyard-bw.png', alt: 'Courtyard architecture' },
  { src: '/assets/hero-coastal.png', alt: 'Mediterranean views' },
];

function ParallaxImage({ src, alt }: { src: string; alt: string }) {
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const onScroll = () => {
      if (!imgRef.current?.parentElement) return;
      const rect = imgRef.current.parentElement.getBoundingClientRect();
      const progress = -rect.top / window.innerHeight;
      imgRef.current.style.transform = `translateY(${progress * 40}px)`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      loading="lazy"
      className="object-cover w-[115%] max-w-none h-[115%]"
    />
  );
}

function GalleryCell({
  src,
  alt,
  delay,
}: {
  src: string;
  alt: string;
  delay: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`relative rounded-2xl overflow-hidden h-[400px] lg:h-[480px] transition-all duration-700 ease-out ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <ParallaxImage src={src} alt={alt} />
    </div>
  );
}

export function ByqStickyGallery() {
  const leftCol = GALLERY.filter((_, i) => i % 2 === 0);
  const rightCol = GALLERY.filter((_, i) => i % 2 === 1);

  return (
    <section id="photos" className="border-t border-border">
      <div className="max-w-6xl mx-auto px-8 py-20">
        <div className="grid lg:grid-cols-[280px_1fr] gap-12">
          <div className="lg:sticky lg:top-24 lg:self-end pb-8">
            <p className="text-[10px] uppercase tracking-eyebrow text-muted-foreground mb-4">
              Gallery
            </p>
            <h2 className="font-display text-4xl tracking-tight">
              Every angle, considered
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-4">
              {leftCol.map((img, i) => (
                <GalleryCell
                  key={img.alt}
                  src={img.src}
                  alt={img.alt}
                  delay={i * 80}
                />
              ))}
            </div>
            <div className="flex flex-col gap-4 sm:pt-16">
              {rightCol.map((img, i) => (
                <GalleryCell
                  key={img.alt}
                  src={img.src}
                  alt={img.alt}
                  delay={i * 80 + 40}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
