CmsGridSection.tsx
"use client";
/**
 * @fonts Mona Sans
 * @fonts Mona Sans Wide
 * @fonts Lora
 */
import * as React from 'react';

const slides = [
  {
    id: 1,
    category: 'For Sale',
    name: 'Serentiy Villas',
    price: '$300,000',
    location: 'Maple Drive 45, New York',
    bedrooms: '4',
    area: '950',
    images: [
      'https://byqsupply-components.netlify.app/Monolith/images/listing1.webp',
      'https://byqsupply-components.netlify.app/Monolith/images/gallery1.webp',
      'https://byqsupply-components.netlify.app/Monolith/images/gallery2.webp',
      'https://byqsupply-components.netlify.app/Monolith/images/gallery3.webp',
      'https://byqsupply-components.netlify.app/Monolith/images/gallery4.webp',
    ],
  },
  {
    id: 2,
    category: 'For Sale',
    name: 'Pollock Apartments',
    price: '$300,000',
    location: 'Maple Drive 45, New York',
    bedrooms: '4',
    area: '950',
    images: [
      'https://byqsupply-components.netlify.app/Monolith/images/listing2.webp',
      'https://byqsupply-components.netlify.app/Monolith/images/gallery1.webp',
      'https://byqsupply-components.netlify.app/Monolith/images/gallery2.webp',
      'https://byqsupply-components.netlify.app/Monolith/images/gallery3.webp',
      'https://byqsupply-components.netlify.app/Monolith/images/gallery4.webp',
    ],
  },
  {
    id: 3,
    category: 'For Sale',
    name: 'Urban oasis',
    price: '$300,000',
    location: 'Maple Drive 45, New York',
    bedrooms: '4',
    area: '950',
    images: [
      'https://byqsupply-components.netlify.app/Monolith/images/listing3.png',
      'https://byqsupply-components.netlify.app/Monolith/images/gallery1.webp',
      'https://byqsupply-components.netlify.app/Monolith/images/gallery2.webp',
      'https://byqsupply-components.netlify.app/Monolith/images/gallery3.webp',
      'https://byqsupply-components.netlify.app/Monolith/images/gallery4.webp',
    ],
  },
];

function PropertyCard({ slide }: { slide: typeof slides[0] }) {
  const [imgIndex, setImgIndex] = React.useState(0);
  const [hovered, setHovered] = React.useState(false);

  const prevImg = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImgIndex((i) => (i - 1 + slide.images.length) % slide.images.length);
  };
  const nextImg = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImgIndex((i) => (i + 1) % slide.images.length);
  };

  return (
    <div
      className="relative overflow-hidden h-[504px] max-[767px]:h-[400px] max-[479px]:h-[300px]"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image area */}
      <div className="relative h-[394px] max-[479px]:h-[300px] overflow-hidden">
        {/* Category badge */}
        <div className="absolute top-3 left-0 z-10 backdrop-blur-md bg-black/40 px-2 py-1">
          <div className="text-white font-['Mona_Sans',sans-serif] text-xs font-semibold uppercase tracking-[0.02em] leading-4">
            {slide.category}
          </div>
        </div>

        {/* Gallery images */}
        <div className="w-full h-full relative overflow-hidden">
          {slide.images.map((src, i) => (
            <img
              key={i}
              src={src}
              alt=""
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${i === imgIndex ? 'opacity-100' : 'opacity-0'}`}
            />
          ))}
        </div>

        {/* Inner gallery prev button */}
        <button
          onClick={prevImg}
          className="absolute left-5 top-1/2 -translate-y-1/2 z-10 rounded-full bg-white/80 backdrop-blur-md text-[#17181c] w-10 h-10 flex items-center justify-center transition-opacity duration-200 opacity-0 group-hover:opacity-100"
          style={{ opacity: hovered ? 1 : 0 }}
          aria-label="Previous image"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M16 8L2 8" stroke="currentColor" strokeWidth="2" />
            <path d="M9 15L2 8L9 1" stroke="currentColor" strokeWidth="2" />
          </svg>
        </button>

        {/* Inner gallery next button */}
        <button
          onClick={nextImg}
          className="absolute right-5 top-1/2 -translate-y-1/2 z-10 rounded-full bg-white/80 backdrop-blur-md text-[#17181c] w-10 h-10 flex items-center justify-center"
          style={{ opacity: hovered ? 1 : 0, transition: 'opacity 0.2s' }}
          aria-label="Next image"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 8H14" stroke="currentColor" strokeWidth="2" />
            <path d="M7 1L14 8L7 15" stroke="currentColor" strokeWidth="2" />
          </svg>
        </button>
      </div>

      {/* Bottom info overlay */}
      <div className="absolute bottom-0 left-0 right-0 z-[2] px-6 pb-6 max-[479px]:px-4">
        <div className="flex flex-col gap-2">
          {/* Room info */}
          <div className="flex items-center gap-4 h-6">
            <div className="flex items-center gap-2">
              <img
                src="https://byqsupply-components.netlify.app/Monolith/images/PropertyIconWhite2.svg"
                loading="lazy"
                alt=""
                className="w-4"
              />
              <div className="flex gap-1">
                <div className="text-white font-['Mona_Sans',sans-serif] text-[10px] max-[479px]:text-[10px] font-semibold uppercase tracking-[0.02em] leading-3">
                  {slide.bedrooms}
                </div>
                <div className="text-white font-['Mona_Sans',sans-serif] text-[10px] max-[479px]:text-[10px] font-semibold uppercase tracking-[0.02em] leading-3">
                  Bedrooms
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <img
                src="https://byqsupply-components.netlify.app/Monolith/images/PropertyIconWhite.svg"
                loading="lazy"
                alt=""
                className="w-4"
              />
              <div className="flex gap-1">
                <div className="text-white font-['Mona_Sans',sans-serif] text-[10px] max-[479px]:text-[10px] font-semibold uppercase tracking-[0.02em] leading-3">
                  {slide.area}
                </div>
                <div className="text-white font-['Mona_Sans',sans-serif] text-[10px] max-[479px]:text-[10px] font-semibold uppercase tracking-[0.02em] leading-3">
                  ft²
                </div>
              </div>
            </div>
          </div>

          {/* Property name */}
          <div className="text-white font-['Mona_Sans_Wide',sans-serif] text-xl max-[479px]:text-base font-extrabold uppercase tracking-[-0.02em] leading-[140%]">
            {slide.name}
          </div>

          {/* Price and location */}
          <div className="h-6 max-[479px]:h-5 overflow-hidden">
            <div className="flex items-center gap-2">
              <div className="text-white font-['Mona_Sans',sans-serif] text-base max-[479px]:text-xs">
                {slide.price}
              </div>
              <div className="text-white font-['Mona_Sans',sans-serif] text-base max-[479px]:text-xs">
                ·
              </div>
              <div className="text-white font-[Lora,sans-serif] text-base max-[479px]:text-xs">
                {slide.location}
              </div>
            </div>
          </div>

          {/* View property link */}
          <div
            className="overflow-hidden transition-all duration-300"
            style={{ height: hovered ? '24px' : '0px' }}
          >
            <a href="#" className="text-white underline font-['Mona_Sans',sans-serif] text-sm max-[479px]:text-xs">
              View property
            </a>
          </div>
        </div>
      </div>

      {/* Gradient overlay */}
      <div
        className="absolute left-0 right-0 z-[1] h-40 pointer-events-none"
        style={{
          bottom: '-16px',
          background: 'linear-gradient(0deg, #000000, transparent)',
        }}
      />
    </div>
  );
}

export function CmsGridSection() {
  const [currentSlide, setCurrentSlide] = React.useState(0);
  const trackRef = React.useRef<HTMLDivElement>(null);
  const [stepPx, setStepPx] = React.useState(0);
  const [btnHovered, setBtnHovered] = React.useState(false);

  // Entrance animation
  const headerRef = React.useRef<HTMLDivElement>(null);
  const [headerVisible, setHeaderVisible] = React.useState(false);

  React.useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setHeaderVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  React.useEffect(() => {
    const measure = () => {
      if (!trackRef.current) return;
      const card = trackRef.current.firstElementChild as HTMLElement | null;
      if (!card) return;
      const gap = parseFloat(getComputedStyle(trackRef.current).gap) || 0;
      setStepPx(card.offsetWidth + gap);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  const totalSlides = slides.length;

  const handlePrev = () => {
    setCurrentSlide((s) => (s - 1 + totalSlides) % totalSlides);
  };

  const handleNext = () => {
    setCurrentSlide((s) => (s + 1) % totalSlides);
  };

  return (
    <section
      className="relative overflow-hidden pt-24 pb-[120px] max-[991px]:pt-16 max-[991px]:pb-16 max-[479px]:pt-12 max-[479px]:pb-12"
      style={{
        backgroundColor: '#17181c',
        color: '#ffffff',
        backgroundImage: "url('https://byqsupply-components.netlify.app/Monolith/images/GridLight.svg')",
        backgroundPosition: '0 0',
        backgroundSize: 'cover',
        fontFamily: "'Mona Sans', sans-serif",
        fontSize: '16px',
        lineHeight: '150%',
        letterSpacing: '-0.01em',
      }}
    >
      {/* Header */}
      <div className="z-[2] w-full max-w-[1800px] mx-auto px-8 max-[479px]:px-4">
        <div
          ref={headerRef}
          className={`flex flex-col items-center text-center gap-6 max-w-[640px] max-[991px]:max-w-[450px] mx-auto mb-16 max-[479px]:mb-12 transition-all duration-700 ease-out ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="flex flex-col gap-4">
            <div className="text-white font-['Mona_Sans',sans-serif] text-xs font-semibold uppercase tracking-[0.02em] leading-4">
              FOR SALE
            </div>
            <div
              className="text-white font-['Mona_Sans',sans-serif] font-semibold leading-none max-[479px]:text-[13vw]"
              style={{
                fontSize: '72px',
                letterSpacing: '-0.04em',
                lineHeight: '100%',
              }}
            >
              Amazing new houses nearby
            </div>
          </div>

          {/* CTA Button */}
          <a
            href="#"
            className="inline-flex items-center justify-center rounded-[100vw] px-6 py-[10px] font-semibold text-base leading-[150%] text-[#17181c] bg-white cursor-pointer no-underline overflow-hidden transition-colors duration-200 max-[479px]:text-sm max-[479px]:px-5 max-[479px]:py-2"
            onMouseEnter={() => setBtnHovered(true)}
            onMouseLeave={() => setBtnHovered(false)}
          >
            <div className="h-6 overflow-hidden max-[479px]:h-auto">
              <div
                className="flex flex-col transition-transform duration-300 ease-out"
                style={{ transform: btnHovered ? 'translateY(-100%)' : 'translateY(0%)' }}
              >
                <div className="flex items-center gap-2 h-6">
                  <div>Browse all</div>
                  <div className="flex items-center justify-center max-[479px]:hidden">
                    <svg width="7" height="10" viewBox="0 0 7 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1 9L5 5L1 1" stroke="currentColor" strokeWidth="2" />
                    </svg>
                  </div>
                </div>
                <div className="flex items-center gap-2 h-6">
                  <div>Browse all</div>
                  <div className="flex items-center justify-center max-[479px]:hidden">
                    <svg width="7" height="10" viewBox="0 0 7 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1 9L5 5L1 1" stroke="currentColor" strokeWidth="2" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </a>
        </div>
      </div>

      {/* Slider */}
      <div className="relative w-full h-full">
        {/* Overflow-hidden wrapper */}
        <div className="overflow-hidden">
          <div
            ref={trackRef}
            className="flex gap-8"
            style={{
              transform: `translateX(-${currentSlide * stepPx}px)`,
              transition: 'transform 700ms ease-out',
            }}
          >
            {slides.map((slide) => (
              <div
                key={slide.id}
                className="w-[50%] max-[991px]:w-[70%] max-[479px]:w-[85%] flex-shrink-0 px-4"
              >
                <PropertyCard slide={slide} />
              </div>
            ))}
          </div>
        </div>

        {/* Prev arrow */}
        <button
          onClick={handlePrev}
          className="absolute top-1/2 -translate-y-1/2 z-10 rounded-full bg-[#f6f6f2] text-[#17181c] w-12 h-12 flex items-center justify-center transition-opacity duration-200 hover:opacity-80"
          style={{ left: '5%' }}
          aria-label="Previous slide"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M16 8L2 8" stroke="currentColor" strokeWidth="2" />
            <path d="M9 15L2 8L9 1" stroke="currentColor" strokeWidth="2" />
          </svg>
        </button>

        {/* Next arrow */}
        <button
          onClick={handleNext}
          className="absolute top-1/2 -translate-y-1/2 z-10 rounded-full bg-[#f6f6f2] text-[#17181c] w-12 h-12 flex items-center justify-center transition-opacity duration-200 hover:opacity-80"
          style={{ right: '5%' }}
          aria-label="Next slide"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 8H14" stroke="currentColor" strokeWidth="2" />
            <path d="M7 1L14 8L7 15" stroke="currentColor" strokeWidth="2" />
          </svg>
        </button>
      </div>
    </section>
  );
}

export default CmsGridSection;
