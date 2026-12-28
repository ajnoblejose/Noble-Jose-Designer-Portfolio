import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, MapPin, X } from 'lucide-react';
import ScrollReveal, { ScrollRevealItem } from '../components/ui/ScrollReveal';
import StickyBackNavigation from '../components/ui/StickyBackNavigation';

/**
 * Editable gallery collection for Beyond the Screen.
 * Add, remove, reorder photographs, or update `location` values here.
 */
const BEYOND_SCREEN_GALLERY = [
  {
    id: 'beyond-01',
    src: '/about/beyond-screen/gallery/01.jpg',
    alt: 'Shepherd guiding a flock of sheep along a rain-slicked mountain road framed by tall pines',
    location: 'Manali, Himachal Pradesh',
    objectPosition: 'object-center',
  },
  {
    id: 'beyond-02',
    src: '/about/beyond-screen/gallery/02.jpg',
    alt: 'Misty mountain ridge rising behind tall deodar trees and hillside rooftops',
    location: 'Old Manali, Himachal Pradesh',
    objectPosition: 'object-center',
  },
  {
    id: 'beyond-03',
    src: '/about/beyond-screen/gallery/03.jpg',
    alt: 'Traditional Theyyam ritual performer illuminated by fire torches at night',
    location: 'Kannur, Kerala',
    objectPosition: 'object-[50%_25%]',
  },
  {
    id: 'beyond-04',
    src: '/about/beyond-screen/gallery/04.jpg',
    alt: 'Traveller balancing a trekking pole beside a clear emerald mountain river',
    location: 'Himachal Pradesh',
    objectPosition: 'object-[50%_22%]',
  },
  {
    id: 'beyond-05',
    src: '/about/beyond-screen/gallery/05.jpg',
    alt: 'Hiker resting on a trailside boulder with a backpack against distant mountain peaks',
    location: 'Hampta Pass Trail, Himachal',
    objectPosition: 'object-[50%_55%]',
  },
  {
    id: 'beyond-06',
    src: '/about/beyond-screen/gallery/06.jpg',
    alt: 'Traveller walking a mountain road backed by snow-dusted peaks',
    location: 'Lahaul Valley, Himachal',
    objectPosition: 'object-[50%_30%]',
  },
  {
    id: 'beyond-07',
    src: '/about/beyond-screen/gallery/07.jpg',
    alt: 'Porters carrying heavy woven packs up a steep misty green mountain trail',
    location: 'Himalayan Trail',
    objectPosition: 'object-center',
  },
  {
    id: 'beyond-08',
    src: '/about/beyond-screen/gallery/08.jpg',
    alt: 'Solitary tree and grazing cow in bright green fields beneath cumulus clouds',
    location: 'Kerala',
    objectPosition: 'object-center',
  },
  {
    id: 'beyond-09',
    src: '/about/beyond-screen/gallery/09.jpg',
    alt: 'Traveller speaking with two young children along a terraced village path',
    location: 'Himachal Pradesh',
    objectPosition: 'object-[50%_35%]',
  },
  {
    id: 'beyond-10',
    src: '/about/beyond-screen/gallery/10.jpg',
    alt: 'Warm traditional meal of roti, rice, dal, and greens served in a brass plate',
    location: 'Himachal Pradesh',
    objectPosition: 'object-center',
  },
  {
    id: 'beyond-11',
    src: '/about/beyond-screen/gallery/11.jpg',
    alt: 'Silhouette of a wooden boat gliding across golden sunset reflections on a river',
    location: 'Kolkata, West Bengal',
    objectPosition: 'object-center',
  },
  {
    id: 'beyond-12',
    src: '/about/beyond-screen/gallery/12.jpg',
    alt: 'Golden sunrise illuminating a winding road through lush hillside tea plantations',
    location: 'Munnar, Kerala',
    objectPosition: 'object-center',
  },
  {
    id: 'beyond-13',
    src: '/about/beyond-screen/gallery/13.jpg',
    alt: 'Hiker walking along a cliffside trail toward a tall cascading mountain waterfall',
    location: 'Sissu Waterfall, Himachal',
    objectPosition: 'object-center',
  },
  {
    id: 'beyond-14',
    src: '/about/beyond-screen/gallery/14.jpg',
    alt: 'Flower vendor holding vibrant orange marigold bouquets at a street market',
    location: 'Bengaluru, Karnataka',
    objectPosition: 'object-[50%_25%]',
  },
];

export default function BeyondTheScreen() {
  const [activePhotoIndex, setActivePhotoIndex] = useState(null);
  const closeButtonRef = useRef(null);
  const lastTriggerRef = useRef(null);
  const touchStartXRef = useRef(null);

  const totalPhotos = BEYOND_SCREEN_GALLERY.length;
  const isLightboxOpen = activePhotoIndex !== null;
  const activePhoto = isLightboxOpen ? BEYOND_SCREEN_GALLERY[activePhotoIndex] : null;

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
          {/* Minimal Editorial Header */}
          <ScrollReveal className="max-w-3xl mb-10 sm:mb-12">
            <p className="font-sans text-xs font-semibold tracking-[0.08em] uppercase text-[#16866B] dark:text-[#28A887] mb-3">
              Photography &amp; Travelling
            </p>
            <h1 className="font-redaction-35 font-normal text-[36px] sm:text-5xl lg:text-[56px] tracking-[-0.025em] text-[var(--text-primary)] leading-[1.08]">
              Beyond the{' '}
              <span className="text-[#16866B] dark:text-[#28A887]">screen</span>
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[var(--text-muted)] font-normal leading-relaxed">
              A collection of outdoor moments and scenes captured away from the desk.
            </p>
          </ScrollReveal>

          {/* Unified Three-Column Full-Bleed Editorial Gallery */}
          <ScrollReveal
            container
            stagger={0.06}
            className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 lg:gap-5"
          >
            {BEYOND_SCREEN_GALLERY.map((photo, index) => (
              <ScrollRevealItem key={photo.id}>
                <button
                  type="button"
                  onClick={(event) => openLightbox(index, event.currentTarget)}
                  aria-label={`View full photograph from ${photo.location}`}
                  className="group relative block w-full aspect-[4/5] overflow-hidden rounded-[20px] sm:rounded-[24px] bg-[var(--bg-secondary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16866B]"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className={`w-full h-full object-cover ${photo.objectPosition} transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:scale-[1.05] motion-reduce:transition-none motion-reduce:transform-none`}
                    loading="lazy"
                    draggable={false}
                  />

                  {/* Subtle Bottom Location Reveal (hover/focus on desktop, always accessible on touch/mobile) */}
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 p-3.5 sm:p-4 pt-12 flex items-center gap-1.5 text-left opacity-100 md:opacity-0 md:translate-y-1.5 md:group-hover:opacity-100 md:group-hover:translate-y-0 md:group-focus-visible:opacity-100 md:group-focus-visible:translate-y-0 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:transform-none"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(8, 11, 10, 0) 0%, rgba(8, 11, 10, 0.78) 100%)',
                    }}
                  >
                    <MapPin size={13} className="text-[#34D399] flex-shrink-0" aria-hidden="true" />
                    <span className="font-sans text-xs sm:text-[13px] font-medium text-white truncate">
                      {photo.location}
                    </span>
                  </div>
                </button>
              </ScrollRevealItem>
            ))}
          </ScrollReveal>
        </div>
      </main>

      {/* Full-Resolution Lightbox Viewer */}
      {isLightboxOpen && activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Photograph from ${activePhoto.location}`}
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

              <span className="inline-flex items-center gap-1.5 font-sans font-medium tracking-wide">
                <MapPin size={14} className="text-[#34D399]" aria-hidden="true" />
                <span>{activePhoto.location}</span>
                <span className="text-white/50 mx-1">·</span>
                <span>
                  {activePhotoIndex + 1} / {totalPhotos}
                </span>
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
