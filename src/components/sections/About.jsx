import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import ScrollReveal, { ScrollRevealItem } from '../ui/ScrollReveal';
import { education, personalInfo } from '../../data/portfolio';

const PROFILE_PORTRAIT_IMAGE = '/about/profile-pic-of-me.jpg';
const TREKKING_CARD_IMAGE = '/about/leading-into-the-wild.jpg';

const ABOUT_BODY =
  "My background blends technology and visual design, giving me a practical eye for product building. Four years in, I still believe the smartest solutions aren't the flashiest ones; they're the ones that disappear into everyday life.";

export const BEYOND_SCREEN_SLIDES = [
  {
    id: 'beyond-01',
    src: '/about/beyond-screen/gallery/01.jpg',
    alt: 'Shepherd guiding a flock of sheep along a rain-slicked mountain road framed by tall pines',
    objectPosition: 'object-center',
  },
  {
    id: 'beyond-02',
    src: '/about/beyond-screen/gallery/02.jpg',
    alt: 'Misty mountain ridge rising behind tall deodar trees and hillside rooftops',
    objectPosition: 'object-center',
  },
  {
    id: 'beyond-03',
    src: '/about/beyond-screen/gallery/03.jpg',
    alt: 'Traditional Theyyam ritual performer illuminated by fire torches at night',
    objectPosition: 'object-[50%_25%]',
  },
  {
    id: 'beyond-04',
    src: '/about/beyond-screen/gallery/04.jpg',
    alt: 'Traveller balancing a trekking pole beside a clear emerald mountain river',
    objectPosition: 'object-[50%_22%]',
  },
  {
    id: 'beyond-05',
    src: '/about/beyond-screen/gallery/05.jpg',
    alt: 'Hiker resting on a trailside boulder with a backpack against distant mountain peaks',
    objectPosition: 'object-[50%_55%]',
  },
  {
    id: 'beyond-06',
    src: '/about/beyond-screen/gallery/06.jpg',
    alt: 'Traveller walking a mountain road backed by snow-dusted peaks',
    objectPosition: 'object-[50%_30%]',
  },
  {
    id: 'beyond-07',
    src: '/about/beyond-screen/gallery/07.jpg',
    alt: 'Porters carrying heavy woven packs up a steep misty green mountain trail',
    objectPosition: 'object-center',
  },
  {
    id: 'beyond-08',
    src: '/about/beyond-screen/gallery/08.jpg',
    alt: 'Solitary tree and grazing cow in bright green fields beneath cumulus clouds',
    objectPosition: 'object-center',
  },
  {
    id: 'beyond-09',
    src: '/about/beyond-screen/gallery/09.jpg',
    alt: 'Traveller speaking with two young children along a terraced village path',
    objectPosition: 'object-[50%_35%]',
  },
  {
    id: 'beyond-10',
    src: '/about/beyond-screen/gallery/10.jpg',
    alt: 'Warm traditional meal of roti, rice, dal, and greens served in a brass plate',
    objectPosition: 'object-center',
  },
  {
    id: 'beyond-11',
    src: '/about/beyond-screen/gallery/11.jpg',
    alt: 'Silhouette of a wooden boat gliding across golden sunset reflections on a river',
    objectPosition: 'object-center',
  },
  {
    id: 'beyond-12',
    src: '/about/beyond-screen/gallery/12.jpg',
    alt: 'Golden sunrise illuminating a winding road through lush hillside tea plantations',
    objectPosition: 'object-center',
  },
  {
    id: 'beyond-13',
    src: '/about/beyond-screen/gallery/13.jpg',
    alt: 'Hiker walking along a cliffside trail toward a tall cascading mountain waterfall',
    objectPosition: 'object-center',
  },
  {
    id: 'beyond-14',
    src: '/about/beyond-screen/gallery/14.jpg',
    alt: 'Flower vendor holding vibrant orange marigold bouquets at a street market',
    objectPosition: 'object-[50%_25%]',
  },
];

function pickRandomFiveSlides(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, 5);
}

// Reuses ProjectBentoCard's overlay hover architecture with subtle neutral tokens (no glow)
const EDUCATION_CARD_CLASSES =
  'work-bento-card group relative flex flex-col w-full rounded-[24px] overflow-hidden bg-[#F0F2F0] dark:bg-[#191C1A] border border-black/[0.06] dark:border-white/[0.08] p-6 md:p-8 transition-transform duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] md:hover:-translate-y-[3px] motion-reduce:transform-none motion-reduce:transition-none';

// Clean rounded full-bleed photo card styling (no emerald glow or pixel-dot overlay)
const PHOTO_CARD_CLASSES =
  'group relative flex flex-col w-full rounded-[24px] overflow-hidden bg-[#101613] border border-black/[0.06] dark:border-white/[0.08] h-[430px] sm:h-[460px] md:h-[440px] lg:h-[520px]';

const SCRIM_STYLE = {
  background:
    'linear-gradient(180deg, rgba(8, 11, 10, 0.78) 0%, rgba(8, 11, 10, 0.18) 42%, rgba(8, 11, 10, 0.62) 100%)',
};

export default function About() {
  const shouldReduceMotion = useReducedMotion();
  const [slides] = useState(() => pickRandomFiveSlides(BEYOND_SCREEN_SLIDES));
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const dragStartXRef = useRef(null);
  const slideCount = slides.length;

  const goToSlide = (nextIndex) => {
    setActiveSlide((nextIndex + slideCount) % slideCount);
  };

  // Auto-advance every 3s across the 5 randomly selected photographs
  useEffect(() => {
    if (shouldReduceMotion || isPaused || slideCount <= 1) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slideCount);
    }, 3000);

    return () => window.clearInterval(timer);
  }, [shouldReduceMotion, isPaused, slideCount]);

  const handleTouchStart = (event) => {
    if (event.touches.length !== 1) return;
    dragStartXRef.current = event.touches[0].clientX;
    setIsPaused(true);
  };

  const handleTouchEnd = (event) => {
    if (dragStartXRef.current === null || event.changedTouches.length === 0) {
      setIsPaused(false);
      return;
    }

    const deltaX = event.changedTouches[0].clientX - dragStartXRef.current;
    dragStartXRef.current = null;

    if (Math.abs(deltaX) > 40) {
      goToSlide(deltaX < 0 ? activeSlide + 1 : activeSlide - 1);
    }

    setIsPaused(false);
  };

  const handlePointerDown = (event) => {
    if (event.pointerType === 'touch' || event.target.closest('[data-carousel-control="true"]')) {
      return;
    }
    dragStartXRef.current = event.clientX;
    setIsPaused(true);
  };

  const handlePointerUp = (event) => {
    if (event.pointerType === 'touch' || dragStartXRef.current === null) return;
    const deltaX = event.clientX - dragStartXRef.current;
    dragStartXRef.current = null;

    if (Math.abs(deltaX) > 40) {
      goToSlide(deltaX < 0 ? activeSlide + 1 : activeSlide - 1);
    }
  };

  const handleCarouselKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goToSlide(activeSlide - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goToSlide(activeSlide + 1);
    }
  };

  return (
    <section id="about" className="py-20 sm:py-28 px-4 md:px-6">
      <div className="editorial-container !px-0 md:!px-6">
        {/* 1. Intro Section: "A quick intro" heading + Navora-styled 3-line statement + paragraph left, responsive portrait right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-8 items-center">
          <ScrollReveal container stagger={0.1} className="lg:col-span-8 flex flex-col justify-center">
            <ScrollRevealItem
              as="h2"
              className="font-redaction-35 font-normal text-[36px] sm:text-5xl lg:text-[56px] tracking-[-0.025em] leading-[1.08] text-[var(--text-primary)] dark:text-white"
            >
              A quick intro
            </ScrollRevealItem>

            {/* Reuses typography of NavoraCaseStudy.jsx line 86 ("Adventure, simplified.") */}
            <ScrollRevealItem
              as="p"
              className="mt-5 sm:mt-6 font-sans text-2xl sm:text-3xl font-medium tracking-tight leading-[1.25] text-[var(--text-primary)] dark:text-white"
            >
              <span className="sm:whitespace-nowrap">
                I&apos;m obsessed with how{' '}
                <span className="text-[#16866B]">things work</span>,
              </span>
              <br className="hidden sm:inline" />{' '}
              <span className="sm:whitespace-nowrap">
                why{' '}
                <span className="text-[#16866B]">they break</span> for people,
              </span>
              <br className="hidden sm:inline" />{' '}
              <span className="sm:whitespace-nowrap">
                and how good design{' '}
                <span className="text-[#16866B]">fixes the gap</span>.
              </span>
            </ScrollRevealItem>

            <ScrollRevealItem
              as="p"
              className="mt-5 sm:mt-6 text-base sm:text-lg text-[var(--text-muted)] font-normal leading-relaxed max-w-2xl"
            >
              {ABOUT_BODY}
            </ScrollRevealItem>
          </ScrollReveal>

          {/* Right Column: Full-width on mobile, proportionate 1:1 square on desktop */}
          <ScrollReveal className="lg:col-span-4 w-full flex justify-start lg:justify-end">
            <div className="w-full md:max-w-[440px] lg:max-w-none lg:w-[290px] aspect-square overflow-hidden rounded-[24px] border border-black/[0.06] dark:border-white/[0.08] bg-[var(--bg-secondary)] shadow-sm">
              <img
                src={PROFILE_PORTRAIT_IMAGE}
                alt={`${personalInfo.name} — ${personalInfo.role}`}
                className="w-full h-full object-cover object-center"
                loading="lazy"
              />
            </div>
          </ScrollReveal>
        </div>

        {/* 2, 3 & 4. Shared Bento Grid */}
        <ScrollReveal
          container
          stagger={0.1}
          className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch"
        >
          {/* Education Card: Subtle ProjectBentoCard pixel-dot overlay & tint hover (no emerald glow) */}
          <ScrollRevealItem as="article" className="md:col-span-2">
            <div data-card-theme="education" className={EDUCATION_CARD_CLASSES}>
              {/* Layer 0: Subtle neutral background tint (400ms) */}
              <div
                aria-hidden="true"
                className="work-bento-hover-bg pointer-events-none absolute inset-0 z-0 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
              />
              {/* Layer 1: Subtle pixel-dot overlay pattern (400ms) */}
              <div
                aria-hidden="true"
                className="work-bento-pixel-dots pointer-events-none absolute inset-0 z-[1] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
              />

              <div className="relative z-10 w-full">
                <h3 className="font-redaction-35 font-normal text-[28px] sm:text-[32px] lg:text-[34px] tracking-[-0.02em] leading-[1.08] text-[#14221D] dark:text-[#F5F5F0] mb-8 sm:mb-9">
                  Education
                </h3>

                {/* Timeline fills 100% available inner card width on md+; vertical left-rail on mobile */}
                <ol className="relative w-full flex flex-col md:grid md:grid-cols-3 md:gap-8">
                  <li
                    aria-hidden="true"
                    className="hidden md:block absolute top-[5px] left-[6px] right-[6px] h-px bg-black/[0.14] dark:bg-white/[0.16] pointer-events-none"
                  />

                  {education.map((item, index) => {
                    const isLatest = index === 0;
                    const isLast = index === education.length - 1;
                    const mdColumnAlign =
                      index === 0
                        ? 'md:items-start md:text-left'
                        : index === 1
                          ? 'md:items-center md:text-center'
                          : 'md:items-end md:text-right';

                    return (
                      <li
                        key={item.degree}
                        className={`relative flex flex-col pl-7 pb-8 last:pb-0 md:pl-0 md:pb-0 ${mdColumnAlign}`}
                      >
                        {!isLast && (
                          <span
                            aria-hidden="true"
                            className="md:hidden absolute left-[5px] top-3 bottom-0 w-px bg-black/[0.14] dark:bg-white/[0.16]"
                          />
                        )}

                        <span
                          aria-hidden="true"
                          className={`absolute left-0 top-1.5 md:static md:mb-5 h-3 w-3 rounded-full flex-shrink-0 ${
                            isLatest
                              ? 'bg-[#16866B] dark:bg-[#28A887] ring-4 ring-[#16866B]/15 dark:ring-[#28A887]/20'
                              : 'border-2 border-[#16866B] dark:border-[#28A887] bg-[#F0F2F0] dark:bg-[#191C1A]'
                          }`}
                        />

                        <p className="font-sans text-xs font-semibold tracking-[0.06em] uppercase text-[#16866B] dark:text-[#28A887]">
                          {item.period}
                        </p>

                        <h4 className="mt-2 font-sans text-base sm:text-[17px] font-semibold tracking-tight text-[#14221D] dark:text-[#F5F5F0] leading-snug">
                          {item.degree}
                        </h4>

                        <p className="mt-1 font-sans text-sm text-[#43544D] dark:text-[#B5BCB8] leading-relaxed">
                          {item.institution}
                        </p>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          </ScrollRevealItem>

          {/* Left Card: Leading Into the Wild (pure grayscale + 1.05x image zoom on desktop hover, no glow/patterns/lift) */}
          <ScrollRevealItem as="article">
            <div className={`${PHOTO_CARD_CLASSES} trekking-card`}>
              <Link
                to="/leading-into-the-wild"
                aria-label="Leading Into the Wild — Read my story"
                className="relative w-full h-full flex-1 flex flex-col items-start justify-start overflow-hidden text-left bg-[#101613] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#16866B]"
              >
                <div className="absolute inset-0 overflow-hidden">
                  <img
                    src={TREKKING_CARD_IMAGE}
                    alt="Noble Jose smiling in an open green meadow holding a trekking pole"
                    className="trekking-card-img w-full h-full object-cover object-center"
                    loading="lazy"
                    draggable={false}
                  />
                </div>

                {/* Subtle Dark Gradient Scrim for heading readability */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={SCRIM_STYLE}
                />

                {/* Subtle Bottom Gradient for bottom-centred identity contrast */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/70 via-black/30 to-transparent"
                />

                {/* Card Title (top-centred) */}
                <div className="pointer-events-none relative z-10 w-full p-6 md:p-8 flex justify-center text-center">
                  <h3 className="font-redaction-35 font-normal text-[28px] sm:text-[32px] lg:text-[34px] tracking-[-0.02em] leading-[1.08] text-white drop-shadow-sm">
                    Leading Into the Wild
                  </h3>
                </div>

                {/* Centred Read my story CTA (always visible on mobile, revealed on hover/focus on desktop) */}
                <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center p-6">
                  <span className="inline-flex items-center gap-2 rounded-full bg-black/60 backdrop-blur-md border border-white/25 px-5 py-2.5 font-sans text-sm font-medium text-white shadow-sm opacity-100 md:opacity-0 md:translate-y-1.5 md:group-hover:opacity-100 md:group-hover:translate-y-0 md:group-focus-visible:opacity-100 md:group-focus-visible:translate-y-0 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:transform-none">
                    <span>Read my story</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </span>
                </div>

                {/* Bottom-Centred Role & Team Identity */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex flex-col items-center justify-end text-center px-5 pb-6 md:px-8 md:pb-7">
                  <span className="font-sans text-base sm:text-[17px] lg:text-[19px] font-bold tracking-[0.08em] uppercase text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)] leading-tight">
                    Trekking Coordinator
                  </span>
                  <span className="mt-2.5 inline-flex items-center px-2.5 py-1 rounded-full bg-[#080B0A] text-[#34D399] border border-[#16866B]/45 font-sans text-[11px] font-semibold tracking-[0.06em] uppercase leading-none">
                    Code &amp; Compass
                  </span>
                </div>
              </Link>
            </div>
          </ScrollRevealItem>

          {/* Right Card: Beyond the screen (5-photo carousel, 3s auto-advance, pixelated mosaic transition, centred View All on hover) */}
          <ScrollRevealItem
            as="article"
            className={PHOTO_CARD_CLASSES}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div
              role="region"
              aria-roledescription="carousel"
              aria-label="Photography and travelling gallery"
              tabIndex={0}
              onFocus={() => setIsPaused(true)}
              onBlur={() => setIsPaused(false)}
              onKeyDown={handleCarouselKeyDown}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUp}
              className="relative flex-1 w-full h-full overflow-hidden bg-[#101613] touch-pan-y select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#16866B]"
            >
              {/* Full-bleed photograph layers with smooth 1000ms dissolve transition + subtle 1.04x hover zoom */}
              <div className="absolute inset-0 h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:transform-none will-change-transform">
                {slides.map((slide, index) => {
                  const isActive = index === activeSlide;

                  return (
                    <img
                      key={slide.id}
                      src={slide.src}
                      alt={slide.alt}
                      aria-hidden={!isActive}
                      className={`absolute inset-0 w-full h-full object-cover ${slide.objectPosition} transition-opacity duration-[1000ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                        isActive ? 'opacity-100 z-[2]' : 'opacity-0 z-[1] pointer-events-none'
                      }`}
                      loading="eager"
                      draggable={false}
                    />
                  );
                })}
              </div>

              {/* Subtle Dark Gradient Scrim for heading readability */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-[5]"
                style={SCRIM_STYLE}
              />

              {/* Subtle Bottom Gradient for bottom-centred category label contrast */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-40 z-[6] bg-gradient-to-t from-black/70 via-black/30 to-transparent"
              />

              {/* Top-Centred Heading (vertically & horizontally aligned with Leading Into the Wild) */}
              <div className="pointer-events-none relative z-[16] w-full p-6 md:p-8 flex justify-center text-center">
                <h3 className="font-redaction-35 font-normal text-[28px] sm:text-[32px] lg:text-[34px] tracking-[-0.02em] leading-[1.08] text-white drop-shadow-sm">
                  Beyond the screen
                </h3>
              </div>

              {/* Centred View All CTA (always accessible on touch/mobile, revealed on hover/focus on desktop) */}
              <div className="pointer-events-none absolute inset-0 z-[16] flex items-center justify-center p-6">
                <Link
                  to="/beyond-the-screen"
                  data-carousel-control="true"
                  aria-label="View all Beyond the screen photographs"
                  className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-black/60 hover:bg-black/75 backdrop-blur-md border border-white/25 px-5 py-2.5 font-sans text-sm font-medium text-white shadow-sm opacity-100 md:opacity-0 md:translate-y-1.5 md:group-hover:opacity-100 md:group-hover:translate-y-0 md:group-focus-within:opacity-100 md:group-focus-within:translate-y-0 transition-[opacity,transform,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:transform-none focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>View All</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </div>

              {/* Bottom Controls: Centred Category Label above Pagination Dots + Left/Right Arrows */}
              <div className="pointer-events-none absolute inset-x-4 bottom-4 z-[16] flex flex-col items-center gap-3">
                <p className="font-sans text-base sm:text-[17px] lg:text-[19px] font-bold tracking-[0.08em] uppercase text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)] leading-tight text-center px-2">
                  Photography &amp; Travelling
                </p>

                <div className="w-full flex items-center justify-between gap-2">
                  <button
                    type="button"
                    data-carousel-control="true"
                    onClick={() => goToSlide(activeSlide - 1)}
                    aria-label="Previous image"
                    className="pointer-events-auto inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/45 hover:bg-black/65 text-white backdrop-blur-md border border-white/15 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <ChevronLeft size={16} aria-hidden="true" />
                  </button>

                  <div
                    role="tablist"
                    aria-label="Select gallery image"
                    className="pointer-events-auto inline-flex items-center gap-1 sm:gap-1.5 rounded-full bg-black/45 backdrop-blur-md border border-white/15 px-2 sm:px-2.5 py-1.5"
                  >
                    {slides.map((slide, index) => {
                      const isActive = index === activeSlide;

                      return (
                        <button
                          key={slide.id}
                          type="button"
                          role="tab"
                          data-carousel-control="true"
                          aria-selected={isActive}
                          aria-label={`Show image ${index + 1} of ${slideCount}`}
                          onClick={() => goToSlide(index)}
                          className={`h-1.5 rounded-full transition-all duration-300 motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                            isActive
                              ? 'w-5 bg-[#28A887]'
                              : 'w-1.5 bg-white/60 hover:bg-white/90'
                          }`}
                        />
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    data-carousel-control="true"
                    onClick={() => goToSlide(activeSlide + 1)}
                    aria-label="Next image"
                    className="pointer-events-auto inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/45 hover:bg-black/65 text-white backdrop-blur-md border border-white/15 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <ChevronRight size={16} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </ScrollRevealItem>
        </ScrollReveal>
      </div>
    </section>
  );
}
