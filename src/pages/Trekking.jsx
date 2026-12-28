import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, Instagram, MapPin, X } from 'lucide-react';
import ScrollReveal, { ScrollRevealItem } from '../components/ui/ScrollReveal';
import StickyBackNavigation from '../components/ui/StickyBackNavigation';

const CODE_AND_COMPASS_INSTAGRAM_URL =
  'https://www.instagram.com/codeandcompass_?utm_source=ig_web_button_share_sheet&bqrl=ZDNlZDc0MzIxNw==';
const CHIMMINI_MAPS_URL =
  'https://www.google.com/maps/place/Chimmini+Wildlife+Sanctuary/@10.4310428,76.4884344,861m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3ba806b6c6b7efc1:0x2a4741b3736cc6a6!8m2!3d10.4310428!4d76.4910093!16zL20vMGR3dnk5?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D';

/**
 * Personal story and 10-photo trail gallery configuration for Leading Into the Wild.
 */
const WILD_STORY_CONFIG = {
  pageTitleLeading: 'Leading Into the',
  pageTitleAccent: 'Wild',
  subtitle:
    'Stories from the trails, encounters with nature, and moments beyond the familiar.',
  location: 'Chimmini Wildlife Sanctuary, Thrissur, Kerala',
  heroImage: {
    src: '/about/leading-into-the-wild/cover-image.jpg',
    alt: 'Code & Compass trekking group gathered on a rocky ridge overlooking misty hills at Chimmini Wildlife Sanctuary',
  },
  sections: [
    {
      id: 'perspective',
      label: '01 · Perspective',
      paragraphs: [
        'Walking a trail once makes you a tourist. Walking it five times under Code and Compass makes you practically part of the local ecosystem. By my sixth Chimmini Wildlife Sanctuary trek in Thrissur, the team decided it was time to stop just letting me walk in the line and officially hand me the baton as trekking coordinator.',
        'As if that wasn’t enough pressure, Decathlon Thrissur partnered up for this expedition and assigned a staff member from their All-India hiking wing to join me. Suddenly, I wasn’t just the guy who knew where the slippery rocks were—I was co-leading a trek with actual outdoor-gear credibility standing right next to me.',
      ],
    },
    {
      id: 'on-the-trail',
      label: '02 · On the trail',
      paragraphs: [
        'Coordinating a trek goes way beyond pointing at a path and saying, "Just up ahead." Between my five-treks-deep Chimmini muscle memory and my Decathlon partner bringing All-India hiking expertise (and probably a much better-packed rucksack), we had the forest covered from both instinct and technique.',
        'It was all about pacing the group, convincing first-timers that the uphill climb is actually good for the soul, and making sure everyone respected the wilderness—and stayed together. Even on a trail I’d walked five times before, leading alongside a pro brought a whole new mix of teamwork, rhythm, inside jokes, and the quiet satisfaction of getting everyone safely back out of the woods.',
      ],
    },
  ],
  galleryHeading: 'Moments Along the Trail',
  galleryImages: [
    {
      id: 'trail-01',
      src: '/about/leading-into-the-wild/1.jpg',
      alt: 'Wooden Chimmony Wildlife Sanctuary Kerala Forest Department keychain held in hand along the forest trail',
      objectPosition: 'object-[50%_55%]',
    },
    {
      id: 'trail-02',
      src: '/about/leading-into-the-wild/2.jpg',
      alt: 'Noble Jose on the Chimmini forest trail with hydration pack, trekking pole, and binoculars',
      objectPosition: 'object-[50%_26%]',
    },
    {
      id: 'trail-03',
      src: '/about/leading-into-the-wild/3.jpg',
      alt: 'Cluster of bright red wild forest fruits scattered across wet leaves at a tree base',
      objectPosition: 'object-[50%_55%]',
    },
    {
      id: 'trail-04',
      src: '/about/leading-into-the-wild/4.jpg',
      alt: 'Hikers ascending a root-lined green forest trail seen from behind',
      objectPosition: 'object-[50%_42%]',
    },
    {
      id: 'trail-05',
      src: '/about/leading-into-the-wild/5.jpg',
      alt: 'Noble Jose standing in a lush misty forest clearing holding a trekking pole',
      objectPosition: 'object-[50%_42%]',
    },
    {
      id: 'trail-06',
      src: '/about/leading-into-the-wild/6.jpg',
      alt: 'Close-up of a brown and white butterfly resting on a muddy hiking boot with a trekking pole behind',
      objectPosition: 'object-[50%_52%]',
    },
    {
      id: 'trail-07',
      src: '/about/leading-into-the-wild/7.jpg',
      alt: 'Trekkers walking across a bright green misty clearing surrounded by forest trees',
      objectPosition: 'object-[50%_55%]',
    },
    {
      id: 'trail-08',
      src: '/about/leading-into-the-wild/8.jpg',
      alt: 'Tall fern-covered tree trunk and lone hiker walking into the misty forest',
      objectPosition: 'object-[50%_52%]',
    },
    {
      id: 'trail-09',
      src: '/about/leading-into-the-wild/9.jpg',
      alt: 'Three trekkers walking past the buttress roots of a towering rainforest tree',
      objectPosition: 'object-[50%_50%]',
    },
  ],
};

export default function Trekking() {
  const [activePhotoIndex, setActivePhotoIndex] = useState(null);
  const closeButtonRef = useRef(null);
  const lastTriggerRef = useRef(null);
  const touchStartXRef = useRef(null);

  const gallery = WILD_STORY_CONFIG.galleryImages;
  const totalPhotos = gallery.length;
  const isLightboxOpen = activePhotoIndex !== null;
  const activePhoto = isLightboxOpen ? gallery[activePhotoIndex] : null;

  const openLightbox = (index, triggerEl) => {
    lastTriggerRef.current = triggerEl;
    setActivePhotoIndex(index);
  };

  const closeLightbox = () => {
    setActivePhotoIndex(null);
    window.setTimeout(() => {
      lastTriggerRef.current?.focus();
    }, 20);
  };

  const showPrevPhoto = () => {
    setActivePhotoIndex((prev) => (prev === null ? 0 : (prev - 1 + totalPhotos) % totalPhotos));
  };

  const showNextPhoto = () => {
    setActivePhotoIndex((prev) => (prev === null ? 0 : (prev + 1) % totalPhotos));
  };

  useEffect(() => {
    if (!isLightboxOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        showPrevPhoto();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        showNextPhoto();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isLightboxOpen, totalPhotos]);

  const handleTouchStart = (event) => {
    if (event.touches.length !== 1) return;
    touchStartXRef.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStartXRef.current === null || event.changedTouches.length === 0) return;
    const deltaX = event.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(deltaX) > 40) {
      if (deltaX < 0) {
        showNextPhoto();
      } else {
        showPrevPhoto();
      }
    }
  };

  return (
    <div className="sticky-nav-page pt-[65px]">
      <StickyBackNavigation label="Back to About" to="/#about" />

      <main className="pt-10 sm:pt-14 pb-20 sm:pb-28 px-4 md:px-6">
        <div className="editorial-container !px-0 md:!px-6">
          {/* Editorial Story Header */}
          <ScrollReveal container stagger={0.1} className="max-w-3xl mb-10 sm:mb-12">
            <ScrollRevealItem className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-4">
              <a
                href={CHIMMINI_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-sans text-xs sm:text-[13px] font-medium text-[#16866B] dark:text-[#28A887] hover:underline underline-offset-4 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16866B] rounded"
              >
                <MapPin size={14} aria-hidden="true" />
                <span>{WILD_STORY_CONFIG.location}</span>
              </a>
            </ScrollRevealItem>

            <ScrollRevealItem
              as="h1"
              className="font-redaction-35 font-normal text-[36px] sm:text-5xl lg:text-[56px] tracking-[-0.025em] text-[var(--text-primary)] leading-[1.08]"
            >
              {WILD_STORY_CONFIG.pageTitleLeading}{' '}
              <span className="text-[#16866B] dark:text-[#28A887]">
                {WILD_STORY_CONFIG.pageTitleAccent}
              </span>
            </ScrollRevealItem>

            <ScrollRevealItem
              as="p"
              className="mt-4 text-base sm:text-lg text-[var(--text-muted)] font-normal leading-relaxed"
            >
              {WILD_STORY_CONFIG.subtitle}
            </ScrollRevealItem>

            {/* Prominent Role & Clickable Team Identity Tags */}
            <ScrollRevealItem className="mt-6 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-[#16866B] text-white font-sans text-xs font-semibold tracking-[0.06em] uppercase leading-none">
                Trekking Coordinator
              </span>

              <a
                href={CODE_AND_COMPASS_INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Code & Compass on Instagram"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#080B0A] hover:bg-[#111A17] text-[#34D399] border border-[#16866B]/45 hover:border-[#34D399]/70 font-sans text-xs font-semibold tracking-[0.06em] uppercase leading-none transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16866B]"
              >
                <Instagram size={13} aria-hidden="true" />
                <span>Code &amp; Compass</span>
              </a>
            </ScrollRevealItem>
          </ScrollReveal>

          {/* Editorial Cover Photograph */}
          <ScrollReveal className="mb-12 sm:mb-16">
            <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] lg:aspect-[16/9] max-h-[580px] overflow-hidden rounded-[24px] border border-black/[0.06] dark:border-white/[0.08] bg-[var(--bg-secondary)]">
              <img
                src={WILD_STORY_CONFIG.heroImage.src}
                alt={WILD_STORY_CONFIG.heroImage.alt}
                className="w-full h-full object-cover object-[50%_45%]"
                loading="eager"
              />
            </div>
          </ScrollReveal>

          {/* Full-Width Editorial Story Sections */}
          <ScrollReveal container stagger={0.1} className="w-full">
            <div className="flex flex-col gap-10">
              {WILD_STORY_CONFIG.sections.map((section) => (
                <ScrollRevealItem
                  key={section.id}
                  as="section"
                  className="pt-6 border-t border-black/[0.08] dark:border-white/[0.1]"
                >
                  <p className="font-sans text-xs font-semibold tracking-[0.08em] uppercase text-[#16866B] dark:text-[#28A887] mb-4">
                    {section.label}
                  </p>
                  <div className="flex flex-col gap-4">
                    {section.paragraphs.map((paragraph, pIdx) => (
                      <p
                        key={pIdx}
                        className="font-sans text-base sm:text-[17px] text-[var(--text-primary)]/90 dark:text-[#D9DFDC] leading-[1.75]"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </ScrollRevealItem>
              ))}
            </div>
          </ScrollReveal>

          {/* Moments Along the Trail — Three-Column Square 10-Photo Editorial Gallery */}
          <ScrollReveal container stagger={0.08} className="mt-14 sm:mt-16 pt-10 border-t border-black/[0.08] dark:border-white/[0.1]">
            <ScrollRevealItem className="mb-6 sm:mb-8">
              <h2 className="font-redaction-35 font-normal text-[28px] sm:text-[34px] lg:text-[40px] tracking-[-0.02em] leading-[1.12] text-[var(--text-primary)]">
                {WILD_STORY_CONFIG.galleryHeading}
              </h2>
            </ScrollRevealItem>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 lg:gap-5">
              {gallery.map((photo, index) => (
                <ScrollRevealItem key={photo.id}>
                  <button
                    type="button"
                    onClick={(event) => openLightbox(index, event.currentTarget)}
                    aria-label={`View full photograph ${index + 1} of ${totalPhotos}: ${photo.alt}`}
                    className="group relative block w-full aspect-square overflow-hidden rounded-[20px] sm:rounded-[24px] border border-black/[0.06] dark:border-white/[0.08] hover:border-[#16866B]/50 dark:hover:border-[#34D399]/50 bg-[var(--bg-secondary)] transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16866B]"
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className={`w-full h-full object-cover ${photo.objectPosition} transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] motion-reduce:transition-none motion-reduce:transform-none`}
                      loading="lazy"
                      draggable={false}
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors duration-300"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/55 backdrop-blur-md border border-white/20 text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300"
                    >
                      <Expand size={14} />
                    </span>
                  </button>
                </ScrollRevealItem>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </main>

      {/* Full-Resolution Lightbox Viewer */}
      {isLightboxOpen && activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Trail photograph viewer"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeLightbox();
            }
          }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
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
            className="relative flex flex-col items-center justify-center max-w-6xl w-full max-h-full gap-4"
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
                onClick={showPrevPhoto}
                aria-label="Previous photograph"
                className="hidden sm:inline-flex mr-4 h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/25 backdrop-blur-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <ChevronLeft size={20} aria-hidden="true" />
              </button>

              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-w-full max-h-[80vh] w-auto h-auto object-contain rounded-[16px] shadow-2xl select-none"
                draggable={false}
              />

              <button
                type="button"
                onClick={showNextPhoto}
                aria-label="Next photograph"
                className="hidden sm:inline-flex ml-4 h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/25 backdrop-blur-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </div>

            <div className="flex items-center gap-4 text-xs sm:text-sm text-white/90">
              <button
                type="button"
                onClick={showPrevPhoto}
                aria-label="Previous photograph"
                className="sm:hidden inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/25"
              >
                <ChevronLeft size={16} aria-hidden="true" />
              </button>

              <span className="font-sans font-medium tracking-wide">
                {activePhotoIndex + 1} / {totalPhotos}
              </span>

              <button
                type="button"
                onClick={showNextPhoto}
                aria-label="Next photograph"
                className="sm:hidden inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/25"
              >
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
