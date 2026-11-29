import { useState, useEffect, useRef, useCallback } from 'react';
import { ArrowDown } from 'lucide-react';
import ScrollReveal, { ScrollRevealItem } from '../ui/ScrollReveal';

export default function Hero() {
  const heroRef = useRef(null);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Eased glow position state
  const [glowPos, setGlowPos] = useState({ x: 500, y: 180 });
  const targetGlowRef = useRef({ x: 500, y: 180 });
  const currentGlowRef = useRef({ x: 500, y: 180 });
  const animFrameRef = useRef(null);

  // Check touch device and reduced motion preferences
  useEffect(() => {
    const isTouch =
      'ontouchstart' in window ||
      navigator.maxTouchPoints > 0 ||
      window.matchMedia('(pointer: coarse)').matches;
    setIsTouchDevice(isTouch);

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(motionQuery.matches);

    const handleMotionChange = (e) => setPrefersReducedMotion(e.matches);
    motionQuery.addEventListener('change', handleMotionChange);

    return () => motionQuery.removeEventListener('change', handleMotionChange);
  }, []);

  // Set default glow position at upper centre
  const setDefaultGlow = useCallback(() => {
    if (heroRef.current) {
      const rect = heroRef.current.getBoundingClientRect();
      const defaultPos = { x: rect.width / 2, y: rect.height * 0.22 };
      targetGlowRef.current = defaultPos;
    }
  }, []);

  useEffect(() => {
    setDefaultGlow();
    const handleResize = () => setDefaultGlow();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [setDefaultGlow]);

  // Animation loop with linear interpolation (lerp) for smooth mouse glow tracking
  useEffect(() => {
    if (prefersReducedMotion || isTouchDevice) return;

    let isMounted = true;
    const animate = () => {
      const ease = 0.06; // Gentle easing for smooth, fluid motion
      const target = targetGlowRef.current;
      const current = currentGlowRef.current;

      current.x += (target.x - current.x) * ease;
      current.y += (target.y - current.y) * ease;

      setGlowPos({ x: current.x, y: current.y });

      if (isMounted) {
        animFrameRef.current = requestAnimationFrame(animate);
      }
    };

    animFrameRef.current = requestAnimationFrame(animate);

    return () => {
      isMounted = false;
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [prefersReducedMotion, isTouchDevice]);

  // Mouse movement handlers
  const handleMouseMove = (e) => {
    if (!heroRef.current || isTouchDevice) return;

    const rect = heroRef.current.getBoundingClientRect();
    const relativeX = e.clientX - rect.left;
    const relativeY = e.clientY - rect.top;

    targetGlowRef.current = { x: relativeX, y: relativeY };
  };

  const handleMouseEnter = (e) => {
    if (isTouchDevice) return;
    handleMouseMove(e);
  };

  const handleMouseLeave = () => {
    setDefaultGlow(); // Smoothly return glow to default upper-centre position
  };

  const scrollToContact = (e) => {
    e.preventDefault();
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative w-full min-h-[92vh] sm:min-h-screen pt-32 sm:pt-40 md:pt-44 pb-20 sm:pb-28 px-6 flex flex-col justify-center items-center overflow-hidden bg-[#F7F9F7] dark:bg-[#080B0A] transition-colors duration-300 border-b border-black/[0.04] dark:border-white/[0.04]"
    >
      {/* 1. Subtle Grain Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.035] dark:opacity-[0.045] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* 2. Faint Vertical Grid Lines fading to bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-40 dark:opacity-30"
        style={{
          backgroundImage: `repeating-linear-gradient(to right, currentColor 0, currentColor 1px, transparent 1px, transparent 80px)`,
          color: 'rgba(20, 34, 29, 0.08)',
          maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 45%, rgba(0,0,0,0) 88%)',
          WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 45%, rgba(0,0,0,0) 88%)',
        }}
      />

      {/* 3. Static Soft Emerald Radial Glow originating from Upper Centre */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/4 w-[600px] sm:w-[920px] h-[480px] sm:h-[640px] rounded-full blur-[100px] sm:blur-[130px] opacity-75 dark:opacity-90 transition-opacity duration-700 bg-[radial-gradient(circle,rgba(22,134,107,0.14)_0%,rgba(22,134,107,0.04)_45%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(13,69,56,0.55)_0%,rgba(22,134,107,0.22)_45%,transparent_70%)]"
      />

      {/* 4a. Light Mode: Smooth Mouse-Responsive Emerald Radial Glow (340px diameter, 24% peak opacity) */}
      {!prefersReducedMotion && !isTouchDevice && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute dark:hidden rounded-full blur-[65px] will-change-transform transition-opacity duration-500 opacity-95"
          style={{
            width: '340px',
            height: '340px',
            left: 0,
            top: 0,
            transform: `translate3d(${glowPos.x - 170}px, ${glowPos.y - 170}px, 0)`,
            background:
              'radial-gradient(circle, rgba(22,134,107,0.24) 0%, rgba(22,134,107,0.14) 30%, rgba(22,134,107,0.05) 55%, transparent 75%)',
          }}
        />
      )}

      {/* 4b. Dark Mode: Smooth Mouse-Responsive Emerald Radial Glow (preserved existing dark mode glow) */}
      {!prefersReducedMotion && !isTouchDevice && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute hidden dark:block rounded-full blur-[90px] sm:blur-[115px] opacity-70 dark:opacity-85 transition-opacity duration-500 will-change-transform"
          style={{
            width: '560px',
            height: '560px',
            left: 0,
            top: 0,
            transform: `translate3d(${glowPos.x - 280}px, ${glowPos.y - 280}px, 0)`,
            background:
              'radial-gradient(circle, rgba(22,134,107,0.24) 0%, rgba(13,69,56,0.18) 40%, rgba(13,69,56,0.06) 65%, transparent 75%)',
          }}
        />
      )}

      {/* 4c. Subtle Static Glow on Touch Devices or when Reduced Motion is preferred */}
      {(isTouchDevice || prefersReducedMotion) && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute dark:hidden rounded-full blur-[65px] opacity-90 top-[22%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px]"
            style={{
              background:
                'radial-gradient(circle, rgba(22,134,107,0.24) 0%, rgba(22,134,107,0.14) 30%, rgba(22,134,107,0.05) 55%, transparent 75%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute hidden dark:block rounded-full blur-[100px] opacity-80 top-[22%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px]"
            style={{
              background:
                'radial-gradient(circle, rgba(22,134,107,0.24) 0%, rgba(13,69,56,0.18) 40%, transparent 75%)',
            }}
          />
        </>
      )}

      {/* Hero Content: Centre-aligned, spacious, minimal */}
      <div className="editorial-container relative z-10 w-full flex flex-col items-center justify-center text-center">
        <ScrollReveal
          container
          stagger={0.12}
          viewport={{ once: false, amount: 0.1 }}
          className="flex flex-col items-center max-w-4xl mx-auto"
        >
          {/* Centre-aligned Headline in Redaction 35 */}
          <ScrollRevealItem
            as="h1"
            className="font-redaction-35 font-normal tracking-[-0.025em] leading-[1.05] text-[#14221D] dark:text-[#F5F5F0] text-5xl sm:text-7xl md:text-8xl lg:text-[112px] xl:text-[128px] 2xl:text-[140px] mb-8 sm:mb-10 text-center select-none"
          >
            Hey there,
            <br />
            I&apos;m Noble Jose.
          </ScrollRevealItem>

          {/* Description: Inter Regular, centred, muted text colour, comfortable line spacing */}
          <ScrollRevealItem className="max-w-2xl mx-auto mb-10 sm:mb-12">
            <p className="font-sans font-normal text-base sm:text-lg md:text-xl text-[#52655D] dark:text-[#A1A8A4] leading-relaxed text-center px-4">
              A Product Designer making sense of complex problems, curious humans
              and increasingly intelligent machines.
            </p>
          </ScrollRevealItem>

          {/* CTA: Minimal pill-shaped glassmorphic button */}
          <ScrollRevealItem className="flex justify-center">
            <a
              href="#contact"
              onClick={scrollToContact}
              className="group relative inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full text-sm font-medium transition-all duration-300 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] bg-white/50 dark:bg-[#16866B]/15 hover:bg-white/80 dark:hover:bg-[#16866B]/25 text-[#14221D] dark:text-[#F5F5F0] border border-[#16866B]/25 dark:border-[#16866B]/35 hover:border-[#16866B]/45 dark:hover:border-[#16866B]/55 backdrop-blur-md shadow-xs hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(22,134,107,0.18)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16866B]"
              aria-label="Get in touch (scroll to contact section)"
            >
              <span>Get in touch</span>
              <ArrowDown
                size={14}
                className="text-[#16866B] transition-transform duration-300 group-hover:translate-y-0.5"
              />
            </a>
          </ScrollRevealItem>
        </ScrollReveal>
      </div>
    </section>
  );
}
