ImageGallerySection.tsx
"use client";
/**
 * @fonts Instrument Sans
 * @fonts Instrument Serif
 */
import * as React from 'react';

interface ParallaxImageProps {
  src: string;
  alt?: string;
}

function ParallaxImage({ src, alt = '' }: ParallaxImageProps) {
  const imgRef = React.useRef<HTMLImageElement>(null);

  React.useEffect(() => {
    const onScroll = () => {
      if (!imgRef.current) return;
      const parent = imgRef.current.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const progress = -rect.top / window.innerHeight;
      imgRef.current.style.transform = `translateY(${progress * 60}px)`;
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
      className="object-cover w-[120%] max-w-none h-[120%] block z-[1] flex-none"
    />
  );
}

interface AnimatedImageWrapProps {
  src: string;
  delay?: number;
}

function AnimatedImageWrap({ src, delay = 0 }: AnimatedImageWrapProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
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
      className={`
        relative rounded-2xl max-[767px]:rounded-xl justify-center items-center w-full flex overflow-hidden
        h-[540px] max-[991px]:h-[400px] max-[767px]:h-[350px] max-[479px]:h-[270px]
        transition-all duration-700 ease-out
        ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
      `}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <ParallaxImage src={src} />
    </div>
  );
}

export function ImageGallerySection() {
  const headingRef = React.useRef<HTMLHeadingElement>(null);
  const [headingVisible, setHeadingVisible] = React.useState(false);

  React.useEffect(() => {
    const el = headingRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setHeadingVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="relative z-[2] border-t border-white/[0.16] pt-0 pb-0">
      {/* Video background wrapper */}
      <div
        className="
          relative z-[10] w-full h-auto flex overflow-clip
          pt-[216px] pb-[500px]
          max-[991px]:pt-[180px]
          max-[767px]:pt-[140px] max-[767px]:pb-[400px]
          max-[479px]:pb-[340px]
        "
      >
        {/* Video background */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover z-0"
          style={{
            backgroundImage:
              'url("https://cdn.prod.website-files.com/684d826b556a837ae013b2e9%2F684ef0a125e45d423c75df60_Wavy%20Background-poster-00001.jpg")',
          }}
        >
          <source
            src="https://byqsupply-components.netlify.app/lavendershore/videos/Wavy-Background-transcode.mp4"
            type="video/mp4"
          />
          <source
            src="https://byqsupply-components.netlify.app/lavendershore/videos/Wavy-Background-transcode.webm"
            type="video/webm"
          />
        </video>

        {/* Main container */}
        <div
          className="
            relative z-[2] max-w-[1800px] px-8 w-full mx-auto
            max-[991px]:px-6
            max-[479px]:px-4
          "
        >
          {/* Two-column grid */}
          <div
            className="
              grid gap-10
              grid-cols-[1fr_2fr]
              items-start
              max-[991px]:grid-cols-1
            "
          >
            {/* Left sticky column */}
            <div
              className="
                flex flex-col gap-6 justify-start items-start max-w-[320px] pb-16
                sticky top-[100%] -translate-y-full
                max-[991px]:static max-[991px]:translate-y-0 max-[991px]:pb-0
                max-[767px]:gap-5
              "
            >
              <div
                className="
                  font-['Instrument_Sans',sans-serif] text-xs font-bold tracking-[3px] uppercase
                  text-white/[0.64]
                  leading-[133%]
                "
              >
                See
              </div>
              <h1
                ref={headingRef}
                className={`
                  z-[1] font-['Instrument_Serif',sans-serif] font-normal
                  text-[88px] leading-[90%] tracking-[-3px] text-white
                  max-[767px]:text-[64px] max-[767px]:tracking-[-2px] max-[767px]:leading-[92%]
                  max-[479px]:text-[52px]
                  transition-all duration-700 ease-out
                  ${headingVisible ? 'opacity-100 blur-0' : 'opacity-0 blur-[20px]'}
                `}
              >
                Fragments of <em>quiet</em>
              </h1>
            </div>

            {/* Right gallery column */}
            <div
              className="
                flex flex-col gap-12
                max-[991px]:gap-6
                max-[479px]:gap-4
              "
            >
              {/* Full-width image 1 */}
              <AnimatedImageWrap
                src="https://byqsupply-components.netlify.app/lavendershore/images/GalleryImage.jpg"
                delay={0}
              />

              {/* Image pair 1 */}
              <div
                className="
                  grid grid-cols-2 gap-12
                  max-[991px]:gap-6
                  max-[479px]:gap-4
                "
              >
                <AnimatedImageWrap
                  src="https://byqsupply-components.netlify.app/lavendershore/images/GalleryImage_2.webp"
                  delay={100}
                />
                <AnimatedImageWrap
                  src="https://byqsupply-components.netlify.app/lavendershore/images/GalleryImage_9.webp"
                  delay={200}
                />
              </div>

              {/* Full-width image 2 */}
              <AnimatedImageWrap
                src="https://byqsupply-components.netlify.app/lavendershore/images/GalleryImage.webp"
                delay={0}
              />

              {/* Image pair 2 */}
              <div
                className="
                  grid grid-cols-2 gap-12
                  max-[991px]:gap-6
                  max-[479px]:gap-4
                "
              >
                <AnimatedImageWrap
                  src="https://byqsupply-components.netlify.app/lavendershore/images/GalleryImage_3.webp"
                  delay={100}
                />
                <AnimatedImageWrap
                  src="https://byqsupply-components.netlify.app/lavendershore/images/GalleryImage_1.webp"
                  delay={200}
                />
              </div>

              {/* Full-width image 3 */}
              <AnimatedImageWrap
                src="https://byqsupply-components.netlify.app/lavendershore/images/GalleryImage_10.webp"
                delay={0}
              />

              {/* Image pair 3 */}
              <div
                className="
                  grid grid-cols-2 gap-12
                  max-[991px]:gap-6
                  max-[479px]:gap-4
                "
              >
                <AnimatedImageWrap
                  src="https://byqsupply-components.netlify.app/lavendershore/images/GalleryImage_5.webp"
                  delay={100}
                />
                <AnimatedImageWrap
                  src="https://byqsupply-components.netlify.app/lavendershore/images/GalleryImage_8.webp"
                  delay={200}
                />
              </div>

              {/* Full-width image 4 */}
              <AnimatedImageWrap
                src="https://byqsupply-components.netlify.app/lavendershore/images/GalleryImage_4.webp"
                delay={0}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ImageGallerySection;
