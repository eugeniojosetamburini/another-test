import { useCallback, useEffect, useRef, useState } from 'react';
import { useGSAP, gsap, motion } from '../lib/motion';
import { useMotionEnabled } from '../hooks/useMotionEnabled';

const PHOTOS = [
  { src: '/assets/hero-coastal.png', alt: 'Cliffside villa and infinity pool at golden hour' },
  { src: '/assets/interior-lounge.png', alt: 'Stone lounge with fireplace' },
  { src: '/assets/bedroom-suite.png', alt: 'Master suite with ocean views' },
  { src: '/assets/aerial-estate.png', alt: 'Aerial view of the estate' },
  { src: '/assets/courtyard-bw.png', alt: 'Courtyard with stone arches' },
];

export function PhotoGallery() {
  const [activePhoto, setActivePhoto] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const galleryRef = useRef<HTMLElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const lightboxImageRef = useRef<HTMLImageElement>(null);
  const captionRef = useRef<HTMLElement>(null);
  const motionEnabled = useMotionEnabled();

  const openLightbox = (index: number) => {
    setActivePhoto(index);
    setLightboxIndex(index);
  };

  const closeLightbox = useCallback(() => {
    if (!motionEnabled || !overlayRef.current) {
      setLightboxIndex(null);
      return;
    }
    gsap.to([overlayRef.current, lightboxImageRef.current, captionRef.current], {
      opacity: 0,
      scale: 0.98,
      duration: motion.fast,
      ease: motion.easeIn,
      onComplete: () => setLightboxIndex(null),
    });
  }, [motionEnabled]);

  const showPrev = () => {
    setLightboxIndex((current) => {
      if (current === null) return null;
      const next = (current - 1 + PHOTOS.length) % PHOTOS.length;
      setActivePhoto(next);
      return next;
    });
  };

  const showNext = () => {
    setLightboxIndex((current) => {
      if (current === null) return null;
      const next = (current + 1) % PHOTOS.length;
      setActivePhoto(next);
      return next;
    });
  };

  useGSAP(
    () => {
      if (lightboxIndex === null) return;
      if (!motionEnabled) {
        gsap.set(
          [overlayRef.current, lightboxImageRef.current, captionRef.current],
          { opacity: 1, scale: 1 }
        );
        return;
      }
      gsap.set([lightboxImageRef.current, captionRef.current], {
        scale: 0.98,
        opacity: 0,
      });
      gsap.to(overlayRef.current, {
        opacity: 1,
        duration: motion.fast,
        ease: motion.ease,
      });
      gsap.to([lightboxImageRef.current, captionRef.current], {
        opacity: 1,
        scale: 1,
        duration: motion.normal,
        ease: motion.ease,
        stagger: 0.05,
      });
    },
    { dependencies: [lightboxIndex, motionEnabled], revertOnUpdate: true }
  );

  useEffect(() => {
    if (lightboxIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeLightbox();
        return;
      }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        setLightboxIndex((current) => {
          if (current === null) return null;
          const next =
            e.key === 'ArrowLeft'
              ? (current - 1 + PHOTOS.length) % PHOTOS.length
              : (current + 1) % PHOTOS.length;
          setActivePhoto(next);
          return next;
        });
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, closeLightbox]);

  const handleThumbEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!motionEnabled) return;
    const img = e.currentTarget.querySelector('img');
    if (img) gsap.to(img, { scale: 1.03, duration: motion.fast, ease: motion.ease });
  };

  const handleThumbLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!motionEnabled) return;
    const img = e.currentTarget.querySelector('img');
    if (img) gsap.to(img, { scale: 1, duration: motion.fast, ease: motion.ease });
  };

  const lightboxPhoto = lightboxIndex !== null ? PHOTOS[lightboxIndex] : null;

  return (
    <section id="photos" ref={galleryRef} aria-labelledby="photos-heading">
      <h2
        id="photos-heading"
        className="font-display text-2xl tracking-tight mb-6 pb-4 border-b border-border"
      >
        Gallery
      </h2>
      <div className="grid grid-cols-4 grid-rows-2 gap-2 rounded-3xl overflow-hidden h-[420px]">
        <button
          type="button"
          onClick={() => openLightbox(activePhoto)}
          onMouseEnter={handleThumbEnter}
          onMouseLeave={handleThumbLeave}
          className="col-span-2 row-span-2 relative overflow-hidden cursor-zoom-in"
          aria-label={`View ${PHOTOS[activePhoto].alt}`}
        >
          <img
            src={PHOTOS[activePhoto].src}
            alt={PHOTOS[activePhoto].alt}
            className="w-full h-full object-cover will-change-transform"
          />
        </button>
        {PHOTOS.slice(1, 5).map((photo, i) => {
          const index = i + 1;
          return (
            <button
              key={photo.src}
              type="button"
              onClick={() => openLightbox(index)}
              onMouseEnter={handleThumbEnter}
              onMouseLeave={handleThumbLeave}
              className={`relative overflow-hidden cursor-zoom-in ${activePhoto === index ? 'ring-2 ring-primary ring-inset' : ''}`}
              aria-label={`View ${photo.alt}`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-full object-cover will-change-transform"
              />
            </button>
          );
        })}
      </div>

      {lightboxPhoto && lightboxIndex !== null && (
        <div
          ref={overlayRef}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-6 md:p-12 opacity-0"
          role="dialog"
          aria-modal="true"
          aria-label="Photo gallery lightbox"
          onClick={closeLightbox}
        >
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full bg-white/10 text-white text-xl flex items-center justify-center hover:bg-white/20 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            aria-label="Close gallery"
          >
            ×
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            className="absolute left-4 md:left-8 z-10 w-10 h-10 rounded-full bg-white/10 text-white text-xl flex items-center justify-center hover:bg-white/20 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            aria-label="Previous photo"
          >
            ‹
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            className="absolute right-4 md:right-8 z-10 w-10 h-10 rounded-full bg-white/10 text-white text-xl flex items-center justify-center hover:bg-white/20 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            aria-label="Next photo"
          >
            ›
          </button>

          <figure
            className="relative max-w-6xl max-h-[90vh] w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              ref={lightboxImageRef}
              src={lightboxPhoto.src}
              alt={lightboxPhoto.alt}
              className="max-w-full max-h-[85vh] w-auto h-auto object-contain rounded-2xl shadow-2xl opacity-0 will-change-transform"
            />
            <figcaption
              ref={captionRef}
              className="mt-4 text-sm text-white/80 text-center max-w-lg opacity-0"
            >
              {lightboxPhoto.alt}
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
