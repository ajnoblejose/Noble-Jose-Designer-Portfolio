import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import ScrollReveal, { ScrollRevealItem } from '../ui/ScrollReveal';
import { education, personalInfo } from '../../data/portfolio';

const PROFILE_PORTRAIT_IMAGE = '/about/profile-pic-of-me.jpg';
const TREKKING_CARD_IMAGE = '/about/sar-paas-kasol-trek.jpg';

const ABOUT_BODY =
  "My background blends technology and visual design, giving me a practical eye for product building. Four years in, I still believe the smartest solutions aren't the flashiest ones; they're the ones that disappear into everyday life.";

const BEYOND_SCREEN_SLIDES = [
  {
    id: 'photo-01',
    src: '/about/beyond-screen/photo-01.jpg',
    alt: 'Beyond the screen photograph 1',
    objectPosition: 'object-[50%_46%]',
  },
  {
    id: 'photo-02',
    src: '/about/beyond-screen/photo-02.jpg',
    alt: 'Beyond the screen photograph 2',
    objectPosition: 'object-[50%_10%]',
  },
  {
    id: 'photo-03',
    src: '/about/beyond-screen/photo-03.jpg',
    alt: 'Beyond the screen photograph 3',
    objectPosition: 'object-[50%_28%]',
  },
  {
    id: 'photo-04',
    src: '/about/beyond-screen/photo-04.jpg',
    alt: 'Beyond the screen photograph 4',
    objectPosition: 'object-[50%_62%]',
  },
  {
    id: 'photo-05',
    src: '/about/beyond-screen/photo-05.jpg',
    alt: 'Beyond the screen photograph 5',
    objectPosition: 'object-[50%_68%]',
  },
];

// Reuses ProjectBentoCard's overlay hover architecture with subtle neutral tokens (no glow)
const EDUCATION_CARD_CLASSES =
  'work-bento-card group relative flex flex-col w-full rounded-[24px] overflow-hidden bg-[#F0F2F0] dark:bg-[#191C1A] border border-black/[0.06] dark:border-white/[0.08] p-6 md:p-8 transition-transform duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] md:hover:-translate-y-[3px] motion-reduce:transform-none motion-reduce:transition-none';

// Clean rounded full-bleed photo card styling (no emerald glow or pixel-dot overlay)
const PHOTO_CARD_CLASSES =
  'group relative flex flex-col w-full rounded-[24px] overflow-hidden bg-[#101613] border border-black/[0.06] dark:border-white/[0.08] h-[430px] sm:h-[460px] md:h-[440px] lg:h-[520px]';

const SCRIM_STYLE = {
  background:
    'linear-gradient(180deg, rgba(8, 11, 10, 0.78) 0%, rgba(8, 11, 10, 0.28) 45%, rgba(8, 11, 10, 0.56) 100%)',
};

export default function About() {
  const shouldReduceMotion = useReducedMotion();
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const dragStartXRef = useRef(null);
  const didDragRef = useRef(false);
  const carouselTriggerRef = useRef(null);
  const closeButtonRef = useRef(null);
  const slideCount = BEYOND_SCREEN_SLIDES.length;

  const goToSlide = (nextIndex) => {
    setActiveSlide((nextIndex + slideCount) % slideCount);
  };

  // Auto-advance horizontally every 2s; pauses on hover/focus/touch, lightbox open, or reduced motion
  useEffect(() => {
    if (shouldReduceMotion || isPaused || lightboxOpen || slideCount <= 1) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slideCount);
    }, 2000);

    return () => window.clearInterval(timer);
  }, [shouldReduceMotion, isPaused, lightboxOpen, slideCount]);

  // Lightbox body scroll lock, Escape/Arrow key handlers, and focus restoration
  useEffect(() => {
    if (!lightboxOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setLightboxOpen(false);
        carouselTriggerRef.current?.focus();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goToSlide(activeSlide - 1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        goToSlide(activeSlide + 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [lightboxOpen, activeSlide]);

  const openLightbox = () => {
    if (didDragRef.current) {
      didDragRef.current = false;
      return;
    }
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    window.setTimeout(() => {
      carouselTriggerRef.current?.focus();
    }, 20);
  };

  const handleTouchStart = (event) => {
    if (event.touches.length !== 1) return;
    dragStartXRef.current = event.touches[0].clientX;
    didDragRef.current = false;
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
      didDragRef.current = true;
      goToSlide(deltaX < 0 ? activeSlide + 1 : activeSlide - 1);
    }

    setIsPaused(false);
  };

  const handlePointerDown = (event) => {
    if (event.pointerType === 'touch' || event.target.closest('[data-carousel-control="true"]')) {
      return;
    }
    dragStartXRef.current = event.clientX;
    didDragRef.current = false;
    setIsPaused(true);
  };

  const handlePointerUp = (event) => {
    if (event.pointerType === 'touch' || dragStartXRef.current === null) return;
    const deltaX = event.clientX - dragStartXRef.current;
    dragStartXRef.current = null;

    if (Math.abs(deltaX) > 40) {
      didDragRef.current = true;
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

  const currentSlide = BEYOND_SCREEN_SLIDES[activeSlide];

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
                I&apos;m obsessed with{' '}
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

          {/* Left Card: I love trekking (Colour -> grayscale hover, centred Read my story CTA -> /trekking) */}
          <ScrollRevealItem as="article" className={PHOTO_CARD_CLASSES}>
            <Link
              to="/trekking"
              aria-label="I love trekking — Read my story"
              className="relative w-full h-full flex-1 flex flex-col items-start justify-start overflow-hidden text-left bg-[#101613] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#16866B]"
            >
              <img
                src={TREKKING_CARD_IMAGE}
                alt="Trekker looking out across misty snow-dusted Himalayan ridges on the Sar Pass trail"
                className="absolute inset-0 w-full h-full object-cover object-[50%_68%] grayscale-0 md:group-hover:grayscale md:group-focus-visible:grayscale transition-[filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                loading="lazy"
                draggable={false}
              />

              {/* Subtle Dark Gradient Scrim for heading readability */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={SCRIM_STYLE}
              />

              {/* Minimal hover darken layer for centred CTA readability */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-black/25 opacity-100 md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
              />

              {/* Heading Only Overlay */}
              <div className="pointer-events-none relative z-10 p-6 md:p-8 max-w-sm">
                <h3 className="font-redaction-35 font-normal text-[28px] sm:text-[32px] lg:text-[34px] tracking-[-0.02em] leading-[1.08] text-white drop-shadow-sm">
                  I love trekking
                </h3>
              </div>

              {/* Centred Read my story CTA (always visible on mobile, revealed on hover/focus on desktop) */}
              <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center p-6">
                <span className="inline-flex items-center gap-2 rounded-full bg-black/60 backdrop-blur-md border border-white/25 px-5 py-2.5 font-sans text-sm font-medium text-white shadow-sm opacity-100 md:opacity-0 md:translate-y-1.5 md:group-hover:opacity-100 md:group-hover:translate-y-0 md:group-focus-visible:opacity-100 md:group-focus-visible:translate-y-0 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:transform-none">
                  <span>Read my story</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </span>
              </div>
            </Link>
          </ScrollRevealItem>

          {/* Right Card: Beyond the screen (5-photo carousel, 2s auto-advance, subtle 1.04x zoom, no pixel dots) */}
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
              {/* Full-bleed horizontal slide track with subtle 1.04x hover zoom */}
              <div className="absolute inset-0 h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:transform-none will-change-transform">
                <div
                  className="flex h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none will-change-transform"
                  style={{ transform: `translate3d(-${activeSlide * 100}%, 0, 0)` }}
                >
                  {BEYOND_SCREEN_SLIDES.map((slide, index) => (
                    <div
                      key={slide.id}
                      aria-hidden={index !== activeSlide}
                      className="relative w-full h-full flex-shrink-0 overflow-hidden"
                    >
                      <img
                        src={slide.src}
                        alt={slide.alt}
                        className={`w-full h-full object-cover ${slide.objectPosition}`}
                        loading="lazy"
                        draggable={false}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Subtle Dark Gradient Scrim for heading readability */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-[5]"
                style={SCRIM_STYLE}
              />

              {/* Clicking photograph opens lightbox viewer (navigation arrows remain independent above at z-16) */}
              <button
                ref={carouselTriggerRef}
                type="button"
                onClick={openLightbox}
                aria-label={`View full photograph: ${currentSlide.alt}`}
                className="absolute inset-0 z-[13] w-full h-full cursor-pointer bg-transparent focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#16866B]"
              />

              {/* Overlaid Supporting Label & Heading */}
              <div className="pointer-events-none relative z-[15] p-6 md:p-8 max-w-sm">
                <p className="font-sans text-[12px] font-medium tracking-[0.08em] uppercase text-white/85 drop-shadow-xs">
                  Photography · Travelling
                </p>

                <h3 className="mt-2 font-redaction-35 font-normal text-[28px] sm:text-[32px] lg:text-[34px] tracking-[-0.02em] leading-[1.08] text-white drop-shadow-sm">
                  Beyond the screen
                </h3>
              </div>

              {/* Previous / Next Arrows & Pagination Dots (never open lightbox) */}
              <div className="pointer-events-none absolute inset-x-4 bottom-4 z-[16] flex items-center justify-between gap-2">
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
                  className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full bg-black/45 backdrop-blur-md border border-white/15 px-2.5 py-1.5"
                >
                  {BEYOND_SCREEN_SLIDES.map((slide, index) => {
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
          </ScrollRevealItem>
        </ScrollReveal>
      </div>

      {/* Full-Size Image Viewer / Lightbox for Beyond the screen */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Beyond the screen photograph viewer"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeLightbox();
            }
          }}
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeLightbox}
            aria-label="Close image viewer"
            className="fixed top-4 right-4 sm:top-6 sm:right-6 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/25 backdrop-blur-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <X size={20} aria-hidden="true" />
          </button>

          <div
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                closeLightbox();
              }
            }}
            className="relative flex flex-col items-center justify-center max-w-5xl w-full max-h-full gap-4"
          >
            <div
              onClick={(event) => {
                if (event.target === event.currentTarget) {
                  closeLightbox();
                }
              }}
              className="relative flex items-center justify-center w-full"
            >
              <button
                type="button"
                onClick={() => goToSlide(activeSlide - 1)}
                aria-label="Previous image"
                className="hidden sm:inline-flex mr-4 h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/25 backdrop-blur-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <ChevronLeft size={20} aria-hidden="true" />
              </button>

              <img
                src={currentSlide.src}
                alt={currentSlide.alt}
                className="max-w-full max-h-[78vh] w-auto h-auto object-contain rounded-[16px] shadow-2xl select-none"
                draggable={false}
              />

              <button
                type="button"
                onClick={() => goToSlide(activeSlide + 1)}
                aria-label="Next image"
                className="hidden sm:inline-flex ml-4 h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/25 backdrop-blur-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </div>

            <div className="flex items-center gap-4 text-xs sm:text-sm text-white/90">
              <button
                type="button"
                onClick={() => goToSlide(activeSlide - 1)}
                aria-label="Previous image"
                className="sm:hidden inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/25"
              >
                <ChevronLeft size={16} aria-hidden="true" />
              </button>

              <span className="font-sans font-medium tracking-wide">
                {activeSlide + 1} / {slideCount}
              </span>

              <button
                type="button"
                onClick={() => goToSlide(activeSlide + 1)}
                aria-label="Next image"
                className="sm:hidden inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/25"
              >
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
