import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Download, RefreshCw, AlertTriangle, CheckCircle2 } from 'lucide-react';
import ScrollReveal, { ScrollRevealItem } from '../components/ui/ScrollReveal';

export default function TrailOSCaseStudy() {
  // Reading progress state
  const [scrollProgress, setScrollProgress] = useState(0);

  // Section 05: Interactive Adaptive Timeline Demonstration
  const [delay, setDelay] = useState(0);

  // Section 10: Comparison Switcher
  const [compareTheme, setCompareTheme] = useState('light');

  // Track scroll progress
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });

    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / totalHeight) * 100)));
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Format minutes into HH:MM string
  const formatTime = (minutes) => {
    const hrs = String(Math.floor(minutes / 60)).padStart(2, '0');
    const mins = String(minutes % 60).padStart(2, '0');
    return `${hrs}:${mins}`;
  };

  // Adaptive Timeline calculations
  const timelineData = useMemo(() => {
    const d = Number(delay);
    const lowReturn = 795 + d; // 13:15 at 0 delay
    const highReturn = 855 + d; // 14:15 at 0 delay
    const upperEstimate = highReturn + 45; // 15:00 at 0 delay, 16:30 at 90 delay
    const surplus = 960 - upperEstimate; // Deadline is 16:00 (960 min)
    const isConflict = surplus < 0;

    // Timeline segments
    const ascent = 180;
    const exploration = 30;
    const summit = 30;
    const descent = 135 + d;
    const reserve = 45;
    const unallocated = Math.max(0, surplus);
    const total = ascent + exploration + summit + descent + reserve + unallocated;

    return {
      delay: d,
      returnRange: `${formatTime(lowReturn)}–${formatTime(highReturn)}`,
      upperWithReserve: formatTime(upperEstimate),
      surplus,
      isConflict,
      segments: {
        ascent: (ascent / total) * 100,
        exploration: (exploration / total) * 100,
        summit: (summit / total) * 100,
        descent: (descent / total) * 100,
        reserve: (reserve / total) * 100,
        unallocated: (unallocated / total) * 100,
      },
    };
  }, [delay]);

  return (
    <article className="trailos-case-study min-h-screen pt-24 sm:pt-28 pb-32 text-[var(--t-ink)] bg-[var(--t-bg)] transition-colors duration-300">
      {/* Top Reading Progress Bar */}
      <div
        role="progressbar"
        aria-valuenow={Math.round(scrollProgress)}
        aria-valuemin="0"
        aria-valuemax="100"
        aria-label="Reading progress"
        className="fixed top-16 left-0 h-[2px] z-40 bg-[#879b70] transition-all duration-100 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Main Container */}
      <div className="editorial-container">
        {/* Top Breadcrumb & Section Navigation */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-4 mb-8 border-b border-[var(--t-line)]">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--t-muted)] hover:text-[var(--t-ink)] transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span>All projects</span>
          </Link>

          <nav
            aria-label="Case study jump links"
            className="hidden lg:flex items-center gap-5 text-xs uppercase tracking-wider text-[var(--t-muted)] font-semibold"
          >
            <a href="#problem" className="hover:text-[var(--t-ink)] transition-colors">Problem</a>
            <a href="#process" className="hover:text-[var(--t-ink)] transition-colors">Process</a>
            <a href="#experience" className="hover:text-[var(--t-ink)] transition-colors">Experience</a>
            <a href="#timeline" className="hover:text-[var(--t-ink)] transition-colors">Timeline</a>
            <a href="#offline" className="hover:text-[var(--t-ink)] transition-colors">Offline</a>
            <a href="#safety" className="hover:text-[var(--t-ink)] transition-colors">Safety</a>
            <a href="#nature" className="hover:text-[var(--t-ink)] transition-colors">Nature</a>
            <a href="#system" className="hover:text-[var(--t-ink)] transition-colors">Design System</a>
            <a href="#validation" className="hover:text-[var(--t-ink)] transition-colors">Validation</a>
          </nav>
        </div>

        {/* 01. HERO / PROJECT INTRODUCTION */}
        <section aria-labelledby="trailos-title" className="mb-16">
          <div className="trailos-contour-bg rounded-[24px] sm:rounded-[32px] overflow-hidden bg-[#293c31] text-[#f5f0e5] p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center min-h-[580px] shadow-2xl relative">
            {/* Left Column: Copy & Logo */}
            <div className="lg:col-span-6 z-10">
              <img
                src="/trailos/assets/logo-paper.svg"
                alt="TrailOS Logo"
                className="w-32 sm:w-36 mb-8 brightness-105"
              />
              <div className="text-xs font-bold tracking-[0.18em] uppercase text-[#c1cda0] mb-4">
                01 / Independent product concept
              </div>
              <h1
                id="trailos-title"
                className="font-noto-serif text-4xl sm:text-6xl lg:text-7xl font-normal tracking-[-0.035em] leading-[1.08] text-[#f5f0e5] mb-6"
              >
                Explore deeper.<br />
                Return wiser.
              </h1>
              <p className="text-base sm:text-lg text-[#d8e0cd] max-w-md font-normal leading-relaxed mb-6">
                An offline-first wilderness companion that connects planning, navigation and the natural world.
              </p>
              <div className="text-xs font-semibold tracking-wider uppercase text-[#c1cda0]">
                Product design · Mobile · 2026
              </div>
            </div>

            {/* Right Column: 3 Angled Reference Screens */}
            <div
              className="lg:col-span-6 relative h-[380px] sm:h-[480px] lg:h-[520px] flex items-end justify-center z-10"
              aria-label="TrailOS reference design screens"
            >
              {/* Screen 1: Discover Home (Light mode, tilted left) */}
              <div className="absolute left-2 sm:left-6 bottom-4 w-[42%] max-w-[210px] -rotate-8 rounded-[20px] sm:rounded-[24px] overflow-hidden shadow-2xl border border-[#8a9a82]/80 bg-[#101a13] p-1 transition-transform duration-300 hover:rotate-0 hover:z-20">
                <img
                  src="/trailos/assets/discover.webp"
                  alt="Discover Home in light mode"
                  className="rounded-[16px] sm:rounded-[20px] w-full"
                />
              </div>

              {/* Screen 2: Active Navigation (Dark mode, centre-top) */}
              <div className="absolute left-[29%] sm:left-[30%] bottom-10 sm:bottom-14 w-[43%] max-w-[220px] -rotate-1 rounded-[20px] sm:rounded-[24px] overflow-hidden shadow-2xl border border-[#8a9a82] bg-[#101a13] p-1 z-10 transition-transform duration-300 hover:scale-105">
                <img
                  src="/trailos/assets/nav.webp"
                  alt="Active Navigation in dark mode"
                  className="rounded-[16px] sm:rounded-[20px] w-full"
                />
              </div>

              {/* Screen 3: Species Details (Dark mode, tilted right) */}
              <div className="absolute right-2 sm:right-6 bottom-2 w-[42%] max-w-[210px] rotate-8 rounded-[20px] sm:rounded-[24px] overflow-hidden shadow-2xl border border-[#8a9a82]/80 bg-[#101a13] p-1 transition-transform duration-300 hover:rotate-0 hover:z-20">
                <img
                  src="/trailos/assets/species.webp"
                  alt="Species Details in dark mode"
                  className="rounded-[16px] sm:rounded-[20px] w-full"
                />
              </div>
            </div>
          </div>

          {/* Metadata Table */}
          <dl className="grid grid-cols-2 md:grid-cols-4 gap-6 py-8 border-b border-[var(--t-line)] text-sm">
            <div>
              <dt className="text-xs uppercase tracking-wider text-[var(--t-muted)] font-bold mb-1">Role</dt>
              <dd className="font-semibold text-[var(--t-ink)]">Product design direction, UX/UI &amp; systems</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-[var(--t-muted)] font-bold mb-1">Project</dt>
              <dd className="font-semibold text-[var(--t-ink)]">Self-initiated concept</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-[var(--t-muted)] font-bold mb-1">Platform</dt>
              <dd className="font-semibold text-[var(--t-ink)]">Mobile-first · iOS &amp; Android concept</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-[var(--t-muted)] font-bold mb-1">Status</dt>
              <dd className="font-semibold text-[var(--t-ink)]">Design &amp; simulated prototype</dd>
            </div>
          </dl>

          {/* Quick CTA Actions */}
          <div className="flex flex-wrap items-center gap-4 mt-8">
            <a
              href="/trailos/prototype.html"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[var(--t-ink)] text-[var(--t-bg)] text-sm font-semibold hover:opacity-90 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16866B]"
            >
              <span>Try the prototype</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <a
              href="#validation"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[var(--t-line)] hover:border-[var(--t-ink)] text-sm font-semibold text-[var(--t-ink)] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16866B]"
            >
              <span>Read validation</span>
            </a>
          </div>

          <p className="mt-4 text-xs text-[var(--t-muted)] leading-relaxed max-w-3xl">
            Design direction and project decisions by Noble Jose. AI-assisted documentation, visual asset generation and prototype implementation. Fictional trail data throughout; not an operational navigation or emergency service.
          </p>
        </section>

        {/* 02. THE PROBLEM */}
        <section id="problem" className="py-16 sm:py-24 border-b border-[var(--t-line)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
            <div className="lg:col-span-6">
              <div className="text-xs font-bold tracking-[0.18em] uppercase text-[var(--t-muted)] mb-3">
                02 / The problem
              </div>
              <h2 className="font-noto-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[var(--t-ink)] leading-tight">
                Knowing the trail is not the same as understanding the journey.
              </h2>
            </div>
            <div className="lg:col-span-6 flex items-end">
              <p className="text-base sm:text-lg text-[var(--t-muted)] leading-relaxed">
                A route can tell you where to go. It does not necessarily tell you how much time you have, what lies ahead, or how to respond when conditions change.
              </p>
            </div>
          </div>

          {/* 3 Core Pain Points */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="p-7 rounded-[18px] bg-[var(--t-panel)] border border-[var(--t-line)] shadow-xs">
              <span className="text-xs uppercase tracking-wider text-[var(--t-muted)] font-semibold block mb-6">
                01 / Time
              </span>
              <h3 className="text-xl font-semibold text-[var(--t-ink)] mb-3">The rush to return</h3>
              <p className="text-sm text-[var(--t-muted)] leading-relaxed">
                Uncertainty about ascent, summit time and descent can turn a day of exploration into a race against the clock.
              </p>
            </div>

            <div className="p-7 rounded-[18px] bg-[var(--t-panel)] border border-[var(--t-line)] shadow-xs">
              <span className="text-xs uppercase tracking-wider text-[var(--t-muted)] font-semibold block mb-6">
                02 / Information
              </span>
              <h3 className="text-xl font-semibold text-[var(--t-ink)] mb-3">Fragmented decisions</h3>
              <p className="text-sm text-[var(--t-muted)] leading-relaxed">
                Water, recent weather, route details, equipment and safety information may be scattered across tools or unavailable offline.
              </p>
            </div>

            <div className="p-7 rounded-[18px] bg-[var(--t-panel)] border border-[var(--t-line)] shadow-xs">
              <span className="text-xs uppercase tracking-wider text-[var(--t-muted)] font-semibold block mb-6">
                03 / Context
              </span>
              <h3 className="text-xl font-semibold text-[var(--t-ink)] mb-3">Missed experiences</h3>
              <p className="text-sm text-[var(--t-muted)] leading-relaxed">
                Viewpoints, habitats and wildlife context can go unnoticed when the priority is simply getting through unfamiliar terrain.
              </p>
            </div>
          </div>

          {/* Origin Callout */}
          <div className="p-8 sm:p-10 rounded-[18px] bg-[var(--t-paper)] border-l-4 border-[#879b70]">
            <div className="text-xs font-bold tracking-wider uppercase text-[var(--t-muted)] mb-3">
              Origin of the concept
            </div>
            <p className="font-noto-serif text-2xl sm:text-3xl text-[var(--t-ink)] leading-snug mb-4">
              How might we help independent trekkers explore more intentionally while making uncertainty visible?
            </p>
            <p className="text-sm sm:text-base text-[var(--t-muted)] leading-relaxed">
              TrailOS began with my own trekking experiences: unfamiliar routes, difficulty finding water, unexpected weather and missed viewpoints. These observations shaped initial product hypotheses, not a representative study of trekkers.
            </p>
          </div>
        </section>

        {/* 03. DISCOVERY & DEFINITION */}
        <section id="process" className="py-16 sm:py-24 border-b border-[var(--t-line)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
            <div className="lg:col-span-6">
              <div className="text-xs font-bold tracking-[0.18em] uppercase text-[var(--t-muted)] mb-3">
                03 / Discovery &amp; definition
              </div>
              <h2 className="font-noto-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[var(--t-ink)] leading-tight">
                From lived experience to a product hypothesis.
              </h2>
            </div>
            <div className="lg:col-span-6 flex items-end">
              <p className="text-base sm:text-lg text-[var(--t-muted)] leading-relaxed">
                I framed the experience around decisions that happen before, during and after a trek, rather than around a single map screen.
              </p>
            </div>
          </div>

          {/* Split: Narrative & Wireframes */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-14">
            <div className="lg:col-span-6 space-y-6">
              <h3 className="text-xl sm:text-2xl font-semibold text-[var(--t-ink)]">
                Exploratory discovery
              </h3>
              <p className="text-sm sm:text-base text-[var(--t-muted)] leading-relaxed">
                Firsthand reflection identified a recurring need for route and elevation context, water availability, weather freshness, equipment and return-time awareness. A preliminary desk review looked at discovery, route planning, offline maps and ecological tools, including AllTrails, Komoot, Gaia GPS, Wikiloc, FarOut and Indiahikes.
              </p>
              <p className="text-sm sm:text-base text-[var(--t-muted)] leading-relaxed">
                The desk review was exploratory, not a formal comparative usability test. It helped establish a direction: integrate planning, navigation and ecological intelligence around the same journey context.
              </p>
              <div className="p-6 rounded-[14px] bg-[var(--t-panel)] border border-[var(--t-line)]">
                <strong className="text-sm font-semibold text-[var(--t-ink)] block mb-1">
                  Primary audience
                </strong>
                <p className="text-xs sm:text-sm text-[var(--t-muted)] leading-relaxed">
                  Independent recreational hikers and day trekkers, initially exploring curated Indian trails. Guest access and offline access to essential information form the MVP direction.
                </p>
              </div>
            </div>

            {/* Grayscale Wireframes */}
            <div className="lg:col-span-6 p-6 sm:p-8 rounded-[20px] bg-[var(--t-paper)] border border-[var(--t-line)]">
              <div className="grid grid-cols-2 gap-4 sm:gap-6">
                <figure className="text-center">
                  <img
                    src="/trailos/assets/wire-discover.webp"
                    alt="Early grayscale Discover Home wireframe"
                    className="rounded-[16px] shadow-sm border border-[var(--t-line)] w-full"
                  />
                  <figcaption className="text-xs font-medium text-[var(--t-muted)] mt-3">
                    Discovery wireframe
                  </figcaption>
                </figure>
                <figure className="text-center">
                  <img
                    src="/trailos/assets/wire-timeline.webp"
                    alt="Early grayscale Adaptive Timeline wireframe"
                    className="rounded-[16px] shadow-sm border border-[var(--t-line)] w-full"
                  />
                  <figcaption className="text-xs font-medium text-[var(--t-muted)] mt-3">
                    Timeline wireframe
                  </figcaption>
                </figure>
              </div>
              <p className="text-xs text-[var(--t-muted)] mt-5 text-center">
                Early reference wireframes: establish content hierarchy and actions before visual styling.
              </p>
            </div>
          </div>

          {/* Six Journeys */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-10">
            <div className="p-4 rounded-b-[12px] bg-[var(--t-paper)] border-t-2 border-[#879b70]">
              <span className="text-xs font-bold text-[var(--t-muted)] block">01</span>
              <strong className="text-sm text-[var(--t-ink)] block my-1">Discover</strong>
              <p className="text-xs text-[var(--t-muted)]">Find and evaluate a trail.</p>
            </div>
            <div className="p-4 rounded-b-[12px] bg-[var(--t-paper)] border-t-2 border-[#879b70]">
              <span className="text-xs font-bold text-[var(--t-muted)] block">02</span>
              <strong className="text-sm text-[var(--t-ink)] block my-1">Prepare</strong>
              <p className="text-xs text-[var(--t-muted)]">Plan time, equipment and offline resources.</p>
            </div>
            <div className="p-4 rounded-b-[12px] bg-[var(--t-paper)] border-t-2 border-[#879b70]">
              <span className="text-xs font-bold text-[var(--t-muted)] block">03</span>
              <strong className="text-sm text-[var(--t-ink)] block my-1">Navigate</strong>
              <p className="text-xs text-[var(--t-muted)]">Understand progress and adapt.</p>
            </div>
            <div className="p-4 rounded-b-[12px] bg-[var(--t-paper)] border-t-2 border-[#879b70]">
              <span className="text-xs font-bold text-[var(--t-muted)] block">04</span>
              <strong className="text-sm text-[var(--t-ink)] block my-1">Safety</strong>
              <p className="text-xs text-[var(--t-muted)]">Recognise uncertainty and limitations.</p>
            </div>
            <div className="p-4 rounded-b-[12px] bg-[var(--t-paper)] border-t-2 border-[#879b70]">
              <span className="text-xs font-bold text-[var(--t-muted)] block">05</span>
              <strong className="text-sm text-[var(--t-ink)] block my-1">Nature</strong>
              <p className="text-xs text-[var(--t-muted)]">Explore habitats and species.</p>
            </div>
            <div className="p-4 rounded-b-[12px] bg-[var(--t-paper)] border-t-2 border-[#879b70]">
              <span className="text-xs font-bold text-[var(--t-muted)] block">06</span>
              <strong className="text-sm text-[var(--t-ink)] block my-1">Reflect</strong>
              <p className="text-xs text-[var(--t-muted)]">Preserve the recorded journey.</p>
            </div>
          </div>

          {/* Product Scope Decision */}
          <div className="p-6 rounded-[14px] bg-[var(--t-panel)] border border-[var(--t-line)]">
            <strong className="text-sm font-semibold text-[var(--t-ink)] block mb-1">
              Product scope decision
            </strong>
            <p className="text-sm text-[var(--t-muted)] leading-relaxed">
              Prioritise independent day treks, locally available information and conservative estimates. Community reporting, AI species identification, group logistics and advanced wearable integration were deferred. Core emergency information should not depend on a paid plan or sign-in.
            </p>
          </div>
        </section>

        {/* 04. THE EXPERIENCE */}
        <section id="experience" className="py-16 sm:py-24 border-b border-[var(--t-line)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
            <div className="lg:col-span-6">
              <div className="text-xs font-bold tracking-[0.18em] uppercase text-[var(--t-muted)] mb-3">
                04 / The experience
              </div>
              <h2 className="font-noto-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[var(--t-ink)] leading-tight">
                One journey. Six connected decisions.
              </h2>
            </div>
            <div className="lg:col-span-6 flex items-end">
              <p className="text-base sm:text-lg text-[var(--t-muted)] leading-relaxed">
                Five primary destinations organise the product: Discover, My Treks, Navigate, Nature and Profile. The active trek replaces global navigation with session and emergency controls.
              </p>
            </div>
          </div>

          {/* 4-Phone Screen Showcase */}
          <div className="trailos-contour-bg rounded-[24px] bg-[#293c31] text-[#f5f0e5] p-8 sm:p-12 mb-8 shadow-xl">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 max-w-5xl mx-auto">
              <figure className="text-center">
                <img
                  src="/trailos/assets/discover.webp"
                  alt="Discover Home reference screen"
                  className="rounded-[18px] sm:rounded-[22px] shadow-lg border border-[#758674]/50 w-full"
                />
                <figcaption className="text-xs font-semibold text-[#d8e0cd] mt-3">
                  Discover
                </figcaption>
              </figure>

              <figure className="text-center">
                <img
                  src="/trailos/assets/details.webp"
                  alt="Trail Details reference screen"
                  className="rounded-[18px] sm:rounded-[22px] shadow-lg border border-[#758674]/50 w-full"
                />
                <figcaption className="text-xs font-semibold text-[#d8e0cd] mt-3">
                  Evaluate
                </figcaption>
              </figure>

              <figure className="text-center">
                <img
                  src="/trailos/assets/prep.webp"
                  alt="Preparation Summary reference screen"
                  className="rounded-[18px] sm:rounded-[22px] shadow-lg border border-[#758674]/50 w-full"
                />
                <figcaption className="text-xs font-semibold text-[#d8e0cd] mt-3">
                  Prepare
                </figcaption>
              </figure>

              <figure className="text-center">
                <img
                  src="/trailos/assets/nav.webp"
                  alt="Active Navigation reference screen"
                  className="rounded-[18px] sm:rounded-[22px] shadow-lg border border-[#758674]/50 w-full"
                />
                <figcaption className="text-xs font-semibold text-[#d8e0cd] mt-3">
                  Navigate
                </figcaption>
              </figure>
            </div>
            <p className="text-xs text-[#c1cda0] text-center mt-6">
              Approved high-fidelity reference designs in light and dark modes. Sample trail information is fictional.
            </p>
          </div>

          {/* 3 Experience Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-7 rounded-[18px] bg-[var(--t-panel)] border border-[var(--t-line)]">
              <h3 className="text-lg font-semibold text-[var(--t-ink)] mb-2">
                Discovery before commitment
              </h3>
              <p className="text-sm text-[var(--t-muted)] leading-relaxed">
                Access advisories, route distance, elevation and journey context appear before planning.
              </p>
            </div>

            <div className="p-7 rounded-[18px] bg-[var(--t-panel)] border border-[var(--t-line)]">
              <h3 className="text-lg font-semibold text-[var(--t-ink)] mb-2">
                Modular preparation
              </h3>
              <p className="text-sm text-[var(--t-muted)] leading-relaxed">
                A review dashboard connects equipment, forecast, itinerary and offline kit without a rigid wizard.
              </p>
            </div>

            <div className="p-7 rounded-[18px] bg-[var(--t-panel)] border border-[var(--t-line)]">
              <h3 className="text-lg font-semibold text-[var(--t-ink)] mb-2">
                Context-preserving navigation
              </h3>
              <p className="text-sm text-[var(--t-muted)] leading-relaxed">
                Waypoints, ecological guides and emergency information preserve the active session context.
              </p>
            </div>
          </div>
        </section>

        {/* 05. SIGNATURE INTERACTION: ADAPTIVE TIMELINE */}
        <section id="timeline" className="py-16 sm:py-24 border-b border-[var(--t-line)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
            <div className="lg:col-span-6">
              <div className="text-xs font-bold tracking-[0.18em] uppercase text-[var(--t-muted)] mb-3">
                05 / Signature interaction
              </div>
              <h2 className="font-noto-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[var(--t-ink)] leading-tight">
                Make time to explore.
              </h2>
            </div>
            <div className="lg:col-span-6 flex items-end">
              <p className="text-base sm:text-lg text-[var(--t-muted)] leading-relaxed">
                The Adaptive Timeline separates ascent, descent, planned stops, a summit break and contingency reserve. It communicates estimates as ranges rather than promises.
              </p>
            </div>
          </div>

          {/* Interactive Calculator & Screens Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-12">
            {/* Left: 2 Screens */}
            <div className="lg:col-span-6 p-6 sm:p-8 rounded-[20px] bg-[var(--t-paper)] border border-[var(--t-line)]">
              <div className="grid grid-cols-2 gap-4 sm:gap-6">
                <figure className="text-center">
                  <img
                    src="/trailos/assets/plan.webp"
                    alt="Create Trek Plan with date, pace and time inputs"
                    className="rounded-[16px] shadow-sm border border-[var(--t-line)] w-full"
                  />
                  <figcaption className="text-xs font-semibold text-[var(--t-muted)] mt-3">
                    Plan the trek
                  </figcaption>
                </figure>

                <figure className="text-center">
                  <img
                    src="/trailos/assets/timeline.webp"
                    alt="Adaptive Timeline with summit and return estimates"
                    className="rounded-[16px] shadow-sm border border-[var(--t-line)] w-full"
                  />
                  <figcaption className="text-xs font-semibold text-[var(--t-muted)] mt-3">
                    Review the timeline
                  </figcaption>
                </figure>
              </div>
            </div>

            {/* Right: Working Interactive Timeline Calculator */}
            <div className="lg:col-span-6 p-6 sm:p-8 rounded-[20px] bg-[var(--t-panel)] border border-[var(--t-line)] shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#16866B]">
                  Interactive demonstration
                </span>
                <span className="text-[11px] text-[var(--t-muted)]">Fictional data</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-semibold text-[var(--t-ink)] mb-1">
                A change in the journey
              </h3>
              <p className="text-xs text-[var(--t-muted)] mb-6">
                Departure 08:00 · Return deadline 16:00 · Normal pace assumption
              </p>

              {/* Slider Control */}
              <div className="mb-6">
                <div className="flex items-center justify-between font-semibold text-sm mb-2 text-[var(--t-ink)]">
                  <label htmlFor="timeline-delay-slider">Additional descent delay</label>
                  <output id="delay-output" htmlFor="timeline-delay-slider" className="text-sm font-bold text-[#16866B]">
                    {timelineData.delay} min
                  </output>
                </div>
                <input
                  id="timeline-delay-slider"
                  type="range"
                  min="0"
                  max="120"
                  step="5"
                  value={delay}
                  onChange={(e) => setDelay(Number(e.target.value))}
                  aria-label="Additional descent delay in minutes"
                  className="w-full h-2 bg-[var(--t-paper)] rounded-lg appearance-none cursor-pointer accent-[#16866B]"
                />
              </div>

              {/* Dynamic Results */}
              <div className="mb-6">
                <span className="text-xs uppercase tracking-wider font-bold text-[var(--t-muted)] block mb-1">
                  Estimated return
                </span>
                <div className="font-noto-serif text-3xl sm:text-4xl font-normal text-[var(--t-ink)] mb-4">
                  {timelineData.returnRange}
                </div>

                <div className="flex justify-between items-center py-2.5 border-t border-[var(--t-line)] text-sm">
                  <span className="text-[var(--t-muted)]">Contingency reserve</span>
                  <strong className="font-semibold text-[var(--t-ink)]">45 min</strong>
                </div>

                <div className="flex justify-between items-center py-2.5 border-t border-[var(--t-line)] text-sm">
                  <span className="text-[var(--t-muted)]">Upper estimate + reserve</span>
                  <strong className="font-semibold text-[var(--t-ink)]">{timelineData.upperWithReserve}</strong>
                </div>
              </div>

              {/* Segmented Timeline Bar */}
              <div
                className="flex h-3.5 rounded-full overflow-hidden mb-3 bg-[var(--t-paper)]"
                aria-hidden="true"
              >
                <span style={{ width: `${timelineData.segments.ascent}%` }} className="bg-[#293c31]" title="Ascent" />
                <span style={{ width: `${timelineData.segments.exploration}%` }} className="bg-[#667a45]" title="Exploration" />
                <span style={{ width: `${timelineData.segments.summit}%` }} className="bg-[#a34f39]" title="Summit break" />
                <span style={{ width: `${timelineData.segments.descent}%` }} className="bg-[#536449]" title="Descent" />
                <span style={{ width: `${timelineData.segments.reserve}%` }} className="bg-[#c1cda0]" title="Reserve" />
                <span style={{ width: `${timelineData.segments.unallocated}%` }} className="bg-[#d1d5c7]" title="Unallocated" />
              </div>

              {/* Legend */}
              <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-[var(--t-muted)] mb-6">
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-[#293c31]" /> Ascent</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-[#667a45]" /> Exploration</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-[#a34f39]" /> Summit break</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-[#536449]" /> Descent</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-[#c1cda0]" /> Reserve</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-[#d1d5c7]" /> Unallocated</span>
              </div>

              {/* Status Callout Box */}
              <div
                role="status"
                aria-live="polite"
                className={`p-4 rounded-[12px] border transition-colors mb-6 ${
                  timelineData.isConflict
                    ? 'bg-[#fce5e1] dark:bg-[#3d1a16] border-[#a82c2c] text-[#a82c2c] dark:text-[#ff9b94]'
                    : 'bg-[var(--t-paper)] border-[var(--t-line)] text-[var(--t-ink)]'
                }`}
              >
                <div className="flex items-center gap-2 text-lg font-bold">
                  {timelineData.isConflict ? (
                    <AlertTriangle className="w-5 h-5 flex-shrink-0 text-[#a82c2c] dark:text-[#ff9b94]" />
                  ) : (
                    <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-[#16866B]" />
                  )}
                  <span>
                    {Math.abs(timelineData.surplus)} min{' '}
                    {timelineData.isConflict ? 'deadline conflict' : 'unallocated'}
                  </span>
                </div>
                <p className="text-xs mt-1 leading-relaxed opacity-90">
                  {timelineData.isConflict
                    ? 'Review the itinerary or appropriate alternatives. Do not speed up simply to recover time.'
                    : 'Not guaranteed exploration time. Conditions may change.'}
                </p>
              </div>

              {/* Reset & Simulation Action Buttons */}
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setDelay(0)}
                  className="px-4 py-2 rounded-full border border-[var(--t-line)] hover:border-[var(--t-ink)] text-xs font-semibold text-[var(--t-ink)] transition-colors flex items-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDelay(90)}
                  className="px-4 py-2 rounded-full border border-[var(--t-line)] hover:border-[#a82c2c] hover:text-[#a82c2c] text-xs font-semibold text-[var(--t-ink)] transition-colors"
                >
                  Simulate conflict (90 min)
                </button>
              </div>

              <p className="text-[11px] text-[var(--t-muted)] mt-5 leading-relaxed">
                Demonstration uses fixed ascent/descent ranges. It is not a validated hiking-time predictor. Never recommend walking faster simply to regain time.
              </p>
            </div>
          </div>

          {/* Design Rationale Callout */}
          <div className="p-6 rounded-[14px] bg-[var(--t-paper)] border-l-4 border-[#879b70]">
            <strong className="text-sm font-semibold text-[var(--t-ink)] block mb-1">
              Design rationale
            </strong>
            <p className="text-sm text-[var(--t-muted)] leading-relaxed">
              Unallocated time is calculated from the upper estimated return plus a planning buffer. A negative balance prompts itinerary review, not a push to maintain pace. The model is deliberately conservative about what it knows.
            </p>
          </div>
        </section>

        {/* 06. OFFLINE-FIRST INTELLIGENCE */}
        <section id="offline" className="py-16 sm:py-24 border-b border-[var(--t-line)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
            <div className="lg:col-span-6">
              <div className="text-xs font-bold tracking-[0.18em] uppercase text-[var(--t-muted)] mb-3">
                06 / Offline-first intelligence
              </div>
              <h2 className="font-noto-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[var(--t-ink)] leading-tight">
                Downloaded does not mean dependable.
              </h2>
            </div>
            <div className="lg:col-span-6 flex items-end">
              <p className="text-base sm:text-lg text-[var(--t-muted)] leading-relaxed">
                A file can be intact while its information is expired or incomplete. The design keeps these conditions separate.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left: Forest Board with 2 Screens */}
            <div className="lg:col-span-6 trailos-contour-bg rounded-[24px] bg-[#293c31] text-[#f5f0e5] p-6 sm:p-8 shadow-xl">
              <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
                <figure className="text-center">
                  <img
                    src="/trailos/assets/offline.webp"
                    alt="Offline Trek Kit with package resource list"
                    className="rounded-[16px] shadow-md border border-[#758674]/50 w-full"
                  />
                  <figcaption className="text-xs font-semibold text-[#d8e0cd] mt-2.5">
                    Offline trek kit
                  </figcaption>
                </figure>
                <figure className="text-center">
                  <img
                    src="/trailos/assets/forecast.webp"
                    alt="Expired forecast warning"
                    className="rounded-[16px] shadow-md border border-[#758674]/50 w-full"
                  />
                  <figcaption className="text-xs font-semibold text-[#d8e0cd] mt-2.5">
                    Expired forecast
                  </figcaption>
                </figure>
              </div>
            </div>

            {/* Right: 3 Critical Distinctions */}
            <div className="lg:col-span-6 divide-y divide-[var(--t-line)]">
              <div className="py-5 first:pt-0">
                <h3 className="text-lg font-semibold text-[var(--t-ink)] mb-1.5">Integrity</h3>
                <p className="text-sm text-[var(--t-muted)] leading-relaxed">
                  Show download completion and verification independently. Interrupted or corrupted packages need recovery.
                </p>
              </div>
              <div className="py-5">
                <h3 className="text-lg font-semibold text-[var(--t-ink)] mb-1.5">Freshness</h3>
                <p className="text-sm text-[var(--t-muted)] leading-relaxed">
                  Preserve the forecast issue time and validity. An expired cached forecast is historical information.
                </p>
              </div>
              <div className="py-5 last:pb-0">
                <h3 className="text-lg font-semibold text-[var(--t-ink)] mb-1.5">Coverage</h3>
                <p className="text-sm text-[var(--t-muted)] leading-relaxed">
                  Make missing data explicit, particularly when no verified evacuation route exists. File verification is not safety clearance.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 07. DESIGNING FOR UNCERTAINTY */}
        <section id="safety" className="py-16 sm:py-24 border-b border-[var(--t-line)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
            <div className="lg:col-span-6">
              <div className="text-xs font-bold tracking-[0.18em] uppercase text-[var(--t-muted)] mb-3">
                07 / Designing for uncertainty
              </div>
              <h2 className="font-noto-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[var(--t-ink)] leading-tight">
                Never let the interface imply more than it knows.
              </h2>
            </div>
            <div className="lg:col-span-6 flex items-end">
              <p className="text-base sm:text-lg text-[var(--t-muted)] leading-relaxed">
                In a wilderness context, confidence without evidence can be more harmful than a missing answer. Safety-related states must be unambiguous.
              </p>
            </div>
          </div>

          {/* 4 Screens Board */}
          <div className="trailos-contour-bg rounded-[24px] bg-[#293c31] text-[#f5f0e5] p-8 sm:p-12 mb-8 shadow-xl">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 max-w-5xl mx-auto">
              <figure className="text-center">
                <img
                  src="/trailos/assets/nav.webp"
                  alt="Navigation with GPS and planned route"
                  className="rounded-[18px] sm:rounded-[22px] shadow-lg border border-[#758674]/50 w-full"
                />
                <figcaption className="text-xs font-semibold text-[#d8e0cd] mt-3">
                  Active navigation
                </figcaption>
              </figure>

              <figure className="text-center">
                <img
                  src="/trailos/assets/no-position.webp"
                  alt="No position available; map retains route without position marker"
                  className="rounded-[18px] sm:rounded-[22px] shadow-lg border border-[#758674]/50 w-full"
                />
                <figcaption className="text-xs font-semibold text-[#d8e0cd] mt-3">
                  No stored position
                </figcaption>
              </figure>

              <figure className="text-center">
                <img
                  src="/trailos/assets/emergency.webp"
                  alt="Emergency dashboard with independent communication status"
                  className="rounded-[18px] sm:rounded-[22px] shadow-lg border border-[#758674]/50 w-full"
                />
                <figcaption className="text-xs font-semibold text-[#d8e0cd] mt-3">
                  Emergency access
                </figcaption>
              </figure>

              <figure className="text-center">
                <img
                  src="/trailos/assets/evac.webp"
                  alt="No verified evacuation route available"
                  className="rounded-[18px] sm:rounded-[22px] shadow-lg border border-[#758674]/50 w-full"
                />
                <figcaption className="text-xs font-semibold text-[#d8e0cd] mt-3">
                  Evacuation limitations
                </figcaption>
              </figure>
            </div>
          </div>

          {/* 4 Uncertainty Rules Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="p-7 rounded-[18px] bg-[var(--t-panel)] border border-[var(--t-line)]">
              <h3 className="text-lg font-semibold text-[var(--t-ink)] mb-2">
                Position ≠ connectivity
              </h3>
              <p className="text-sm text-[var(--t-muted)] leading-relaxed">
                GPS, internet and voice-call availability are independent. Suppress live estimates when prerequisites are missing; identify last known position only when it exists.
              </p>
            </div>

            <div className="p-7 rounded-[18px] bg-[var(--t-panel)] border border-[var(--t-line)]">
              <h3 className="text-lg font-semibold text-[var(--t-ink)] mb-2">
                Attempt ≠ receipt
              </h3>
              <p className="text-sm text-[var(--t-muted)] leading-relaxed">
                Communication outcomes must reflect actual service responses. A transmission does not establish rescue or even receipt unless confirmed.
              </p>
            </div>

            <div className="p-7 rounded-[18px] bg-[var(--t-panel)] border border-[var(--t-line)]">
              <h3 className="text-lg font-semibold text-[var(--t-ink)] mb-2">
                Availability ≠ potability
              </h3>
              <p className="text-sm text-[var(--t-muted)] leading-relaxed">
                A historical water report does not establish current availability or drinking-water quality.
              </p>
            </div>

            <div className="p-7 rounded-[18px] bg-[var(--t-panel)] border border-[var(--t-line)]">
              <h3 className="text-lg font-semibold text-[var(--t-ink)] mb-2">
                Track ≠ safe exit
              </h3>
              <p className="text-sm text-[var(--t-muted)] leading-relaxed">
                A recorded track is not a verified evacuation route. Official restrictions and documented guidance take precedence.
              </p>
            </div>
          </div>

          <p className="text-xs text-[var(--t-muted)] leading-relaxed">
            These are product-design rules, not operational safety advice. Specialist safety review and field validation remain pending.
          </p>
        </section>

        {/* 08. BIODIVERSITY & REFLECTION */}
        <section id="nature" className="py-16 sm:py-24 border-b border-[var(--t-line)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
            <div className="lg:col-span-6">
              <div className="text-xs font-bold tracking-[0.18em] uppercase text-[var(--t-muted)] mb-3">
                08 / Biodiversity &amp; reflection
              </div>
              <h2 className="font-noto-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[var(--t-ink)] leading-tight">
                The destination is not the whole story.
              </h2>
            </div>
            <div className="lg:col-span-6 flex items-end">
              <p className="text-base sm:text-lg text-[var(--t-muted)] leading-relaxed">
                Living Atlas introduces regional ecological context and a personal archive, encouraging curiosity rather than competition or guaranteed sightings.
              </p>
            </div>
          </div>

          {/* 4 Screens Board */}
          <div className="rounded-[24px] bg-[var(--t-paper)] border border-[var(--t-line)] p-8 sm:p-12 mb-8 shadow-sm">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 max-w-5xl mx-auto">
              <figure className="text-center">
                <img
                  src="/trailos/assets/nature.webp"
                  alt="Nature Home ecological category grid"
                  className="rounded-[18px] sm:rounded-[22px] shadow-sm border border-[var(--t-line)] w-full"
                />
                <figcaption className="text-xs font-semibold text-[var(--t-muted)] mt-3">
                  Regional discovery
                </figcaption>
              </figure>

              <figure className="text-center">
                <img
                  src="/trailos/assets/species.webp"
                  alt="Great hornbill species reference with illustrative information"
                  className="rounded-[18px] sm:rounded-[22px] shadow-sm border border-[var(--t-line)] w-full"
                />
                <figcaption className="text-xs font-semibold text-[var(--t-muted)] mt-3">
                  Species information
                </figcaption>
              </figure>

              <figure className="text-center">
                <img
                  src="/trailos/assets/summary.webp"
                  alt="Completed Trek Summary"
                  className="rounded-[18px] sm:rounded-[22px] shadow-sm border border-[var(--t-line)] w-full"
                />
                <figcaption className="text-xs font-semibold text-[var(--t-muted)] mt-3">
                  Recorded activity
                </figcaption>
              </figure>

              <figure className="text-center">
                <img
                  src="/trailos/assets/history.webp"
                  alt="Trek History personal archive"
                  className="rounded-[18px] sm:rounded-[22px] shadow-sm border border-[var(--t-line)] w-full"
                />
                <figcaption className="text-xs font-semibold text-[var(--t-muted)] mt-3">
                  Personal archive
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Responsible Exploration Callout */}
          <div className="p-6 rounded-[14px] bg-[var(--t-panel)] border border-[var(--t-line)]">
            <strong className="text-sm font-semibold text-[var(--t-ink)] block mb-1">
              Responsible exploration
            </strong>
            <p className="text-sm text-[var(--t-muted)] leading-relaxed">
              General habitats rather than sensitive precise coordinates; regional presence is unconfirmed. Post-trek summaries preserve recording gaps and early completion without treating a summit as the only successful outcome. Illustrations and ecological records are illustrative, not scientifically reviewed.
            </p>
          </div>
        </section>

        {/* 09. VISUAL IDENTITY & DESIGN SYSTEM */}
        <section id="system" className="py-16 sm:py-24 border-b border-[var(--t-line)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
            <div className="lg:col-span-6">
              <div className="text-xs font-bold tracking-[0.18em] uppercase text-[var(--t-muted)] mb-3">
                09 / Visual identity &amp; design system
              </div>
              <h2 className="font-noto-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[var(--t-ink)] leading-tight">
                Living Atlas.
              </h2>
            </div>
            <div className="lg:col-span-6 flex items-end">
              <p className="text-base sm:text-lg text-[var(--t-muted)] leading-relaxed">
                A field-guide sensibility paired with the clarity of an outdoor instrument. Editorial typography for exploration; precise functional typography for decisions.
              </p>
            </div>
          </div>

          {/* Brand & Palette Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-12">
            <div className="lg:col-span-6">
              <div className="p-6 rounded-[18px] bg-[var(--t-paper)] border border-[var(--t-line)] mb-4">
                <img
                  src="/trailos/assets/brand.webp"
                  alt="Approved TrailOS Atlas Needle logo and Living Atlas brand palette"
                  className="rounded-[10px] w-full"
                />
              </div>

              {/* Swatches Grid */}
              <div className="grid grid-cols-5 gap-2" aria-label="Living Atlas brand palette">
                <div className="rounded-[8px] min-h-[76px] p-2.5 text-[11px] font-semibold flex flex-col justify-end bg-[#293c31] text-[#f5f0e5]">
                  <span>Forest Ink</span>
                  <span className="opacity-75 text-[9px]">#293C31</span>
                </div>
                <div className="rounded-[8px] min-h-[76px] p-2.5 text-[11px] font-semibold flex flex-col justify-end bg-[#667a45] text-white">
                  <span>Moss</span>
                  <span className="opacity-75 text-[9px]">#667A45</span>
                </div>
                <div className="rounded-[8px] min-h-[76px] p-2.5 text-[11px] font-semibold flex flex-col justify-end bg-[#c1cda0] text-[#293c31]">
                  <span>Fern</span>
                  <span className="opacity-75 text-[9px]">#C1CDA0</span>
                </div>
                <div className="rounded-[8px] min-h-[76px] p-2.5 text-[11px] font-semibold flex flex-col justify-end bg-[#f5f0e5] text-[#293c31] border border-[var(--t-line)]">
                  <span>Paper</span>
                  <span className="opacity-75 text-[9px]">#F5F0E5</span>
                </div>
                <div className="rounded-[8px] min-h-[76px] p-2.5 text-[11px] font-semibold flex flex-col justify-end bg-[#a34f39] text-white">
                  <span>Clay</span>
                  <span className="opacity-75 text-[9px]">#A34F39</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-[var(--t-ink)] mb-2">Atlas Needle</h3>
                <p className="text-sm sm:text-base text-[var(--t-muted)] leading-relaxed">
                  The open compass form represents direction and freedom; a leaf brings the ecosystem into the identity, with a trail suggested by negative space.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-[var(--t-ink)] mb-2">Atlas Design System v1.0</h3>
                <p className="text-sm sm:text-base text-[var(--t-muted)] leading-relaxed">
                  Semantic light/dark variables, Noto Serif editorial type, Inter for functional information, a 4 px spacing foundation, 48-unit interaction targets and distinct cartographic patterns. Critical states use labels, icons and contrast rather than colour alone.
                </p>
                <p className="text-xs text-[var(--t-muted)] mt-2 italic">
                  Native Figma library bindings and device accessibility remain unverified.
                </p>
              </div>
            </div>
          </div>

          {/* Design System Artwork Boards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <figure className="p-6 rounded-[18px] bg-[var(--t-paper)] border border-[var(--t-line)]">
              <img
                src="/trailos/assets/components.webp"
                alt="Atlas product component board in light mode"
                className="rounded-[10px] w-full mb-3"
              />
              <figcaption className="text-xs font-medium text-[var(--t-muted)]">
                Reusable product components
              </figcaption>
            </figure>

            <figure className="p-6 rounded-[18px] bg-[var(--t-paper)] border border-[var(--t-line)]">
              <img
                src="/trailos/assets/cartography.webp"
                alt="Atlas dark mode cartography and line patterns"
                className="rounded-[10px] w-full mb-3"
              />
              <figcaption className="text-xs font-medium text-[var(--t-muted)]">
                Map tokens and distinct route patterns
              </figcaption>
            </figure>
          </div>
        </section>

        {/* 10. TECHNICAL VALIDATION & ITERATION */}
        <section id="validation" className="py-16 sm:py-24 border-b border-[var(--t-line)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
            <div className="lg:col-span-6">
              <div className="text-xs font-bold tracking-[0.18em] uppercase text-[var(--t-muted)] mb-3">
                10 / Technical evaluation &amp; iteration
              </div>
              <h2 className="font-noto-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[var(--t-ink)] leading-tight">
                Test the logic, not just the layout.
              </h2>
            </div>
            <div className="lg:col-span-6 flex items-end">
              <p className="text-base sm:text-lg text-[var(--t-muted)] leading-relaxed">
                The first browser prototype combined static artwork and a separate simulation model. Inspection revealed that those two sources could contradict each other.
              </p>
            </div>
          </div>

          {/* Concrete Inspection Finding Callout */}
          <div className="p-6 rounded-[14px] bg-[var(--t-paper)] border-l-4 border-[#879b70] mb-8">
            <strong className="text-sm font-semibold text-[var(--t-ink)] block mb-1">
              Concrete inspection finding
            </strong>
            <p className="text-sm text-[var(--t-muted)] leading-relaxed">
              When GPS and a stored position were both unavailable, the reference screen continued to show a last known fix. The model correctly reported no reliable position. The discrepancy was reproduced during technical evaluation, not a participant session.
            </p>
          </div>

          {/* Interactive Comparison Switcher */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4" aria-label="Comparison theme switcher">
              <button
                type="button"
                onClick={() => setCompareTheme('light')}
                aria-pressed={compareTheme === 'light'}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                  compareTheme === 'light'
                    ? 'bg-[var(--t-ink)] text-[var(--t-bg)]'
                    : 'bg-[var(--t-panel)] border border-[var(--t-line)] text-[var(--t-ink)] hover:border-[var(--t-ink)]'
                }`}
              >
                Light comparison
              </button>
              <button
                type="button"
                onClick={() => setCompareTheme('dark')}
                aria-pressed={compareTheme === 'dark'}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                  compareTheme === 'dark'
                    ? 'bg-[var(--t-ink)] text-[var(--t-bg)]'
                    : 'bg-[var(--t-panel)] border border-[var(--t-line)] text-[var(--t-ink)] hover:border-[var(--t-ink)]'
                }`}
              >
                Dark comparison
              </button>
            </div>

            <figure className="p-6 rounded-[20px] bg-[var(--t-paper)] border border-[var(--t-line)]">
              <img
                src={
                  compareTheme === 'light'
                    ? '/trailos/assets/refinement-light.webp'
                    : '/trailos/assets/refinement-dark.webp'
                }
                alt={`Phase 10A before and after: navigation and emergency no-position states (${compareTheme} mode)`}
                className="rounded-[12px] w-full mb-3"
              />
              <figcaption className="text-xs text-[var(--t-muted)] leading-relaxed">
                Actual Phase 10A reference artwork comparisons. New GPS states remove the misleading fix, and Discover&apos;s hit area is expanded.
              </figcaption>
            </figure>
          </div>

          {/* Before & After Panels */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="p-7 rounded-[18px] bg-[var(--t-panel)] border border-[var(--t-line)]">
              <span className="text-[11px] uppercase tracking-wider font-bold text-[var(--t-muted)] block mb-2">
                Before / Prototype v1.0
              </span>
              <h3 className="text-lg font-semibold text-[var(--t-ink)] mb-2">
                Static artwork + separate logic
              </h3>
              <p className="text-sm text-[var(--t-muted)] leading-relaxed">
                Scaled hotspots, occasional keyboard focus loss and live/static divergence.
              </p>
            </div>

            <div className="p-7 rounded-[18px] bg-[var(--t-panel)] border border-[var(--t-line)]">
              <span className="text-[11px] uppercase tracking-wider font-bold text-[var(--t-muted)] block mb-2">
                After / Prototype v1.1
              </span>
              <h3 className="text-lg font-semibold text-[var(--t-ink)] mb-2">
                Shared state + semantic HTML
              </h3>
              <p className="text-sm text-[var(--t-muted)] leading-relaxed">
                One source of truth for live status, native controls, focus restoration and independent responsive interaction targets. Approved artwork remains available as labelled reference.
              </p>
            </div>
          </div>

          {/* Genuine Technical Regression Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="p-6 rounded-[18px] bg-[var(--t-panel)] border border-[var(--t-line)]">
              <span className="text-[11px] uppercase tracking-wider font-bold text-[var(--t-muted)] block mb-1">
                Model checks
              </span>
              <div className="font-noto-serif text-4xl sm:text-5xl font-normal text-[var(--t-ink)] my-2">
                22/22
              </div>
              <p className="text-xs text-[var(--t-muted)] leading-relaxed">
                Deterministic assertions passed for selected fictional scenarios.
              </p>
            </div>

            <div className="p-6 rounded-[18px] bg-[var(--t-panel)] border border-[var(--t-line)]">
              <span className="text-[11px] uppercase tracking-wider font-bold text-[var(--t-muted)] block mb-1">
                Responsive checks
              </span>
              <div className="font-noto-serif text-4xl sm:text-5xl font-normal text-[var(--t-ink)] my-2">
                96/96
              </div>
              <p className="text-xs text-[var(--t-muted)] leading-relaxed">
                24 core interfaces × 2 themes × 2 widths (320/390 CSS px).
              </p>
            </div>

            <div className="p-6 rounded-[18px] bg-[var(--t-panel)] border border-[var(--t-line)]">
              <span className="text-[11px] uppercase tracking-wider font-bold text-[var(--t-muted)] block mb-1">
                Reference hit area
              </span>
              <div className="font-noto-serif text-4xl sm:text-5xl font-normal text-[var(--t-ink)] my-2">
                36 → 48
              </div>
              <p className="text-xs text-[var(--t-muted)] leading-relaxed">
                Browse all target height, in reference pixels. Not a usability improvement rate.
              </p>
            </div>
          </div>

          {/* Download Logs */}
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <a
              href="/trailos/evidence/Model_Regression_Results.txt"
              download
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[var(--t-line)] hover:border-[var(--t-ink)] text-xs font-semibold text-[var(--t-ink)] transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Model test log</span>
            </a>
            <a
              href="/trailos/evidence/Browser_Regression_Results.txt"
              download
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[var(--t-line)] hover:border-[var(--t-ink)] text-xs font-semibold text-[var(--t-ink)] transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Browser test log</span>
            </a>
            <a
              href="/trailos/evidence/Refinement_Log.csv"
              download
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[var(--t-line)] hover:border-[var(--t-ink)] text-xs font-semibold text-[var(--t-ink)] transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Refinement log</span>
            </a>
          </div>

          <p className="text-xs text-[var(--t-muted)] mb-8 leading-relaxed">
            Technical results only: selected Chromium scenarios and model checks, not field reliability, accessibility certification, participant outcomes or production readiness.
          </p>

          <figure className="p-6 rounded-[20px] bg-[var(--t-paper)] border border-[var(--t-line)]">
            <img
              src="/trailos/assets/prototype.webp"
              alt="Refined v1.1 browser prototype with state-driven mobile view and separate Simulation Lab"
              className="rounded-[12px] w-full mb-3"
            />
            <figcaption className="text-xs text-[var(--t-muted)] leading-relaxed">
              Functional browser prototype v1.1: semantic live interface and moderator-facing simulation panel. Not a pixel-identical recreation of the reference SVGs.
            </figcaption>
          </figure>
        </section>

        {/* 11. OUTCOMES & FUTURE SCOPE */}
        <section id="outcome" className="py-16 sm:py-24 border-b border-[var(--t-line)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
            <div className="lg:col-span-6">
              <div className="text-xs font-bold tracking-[0.18em] uppercase text-[var(--t-muted)] mb-3">
                11 / Outcome &amp; next steps
              </div>
              <h2 className="font-noto-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[var(--t-ink)] leading-tight">
                A foundation for validation.
              </h2>
            </div>
            <div className="lg:col-span-6 flex items-end">
              <p className="text-base sm:text-lg text-[var(--t-muted)] leading-relaxed">
                TrailOS is a concept with a coherent design system and a working research harness. It has not been launched or tested with recruited participants.
              </p>
            </div>
          </div>

          {/* 3 Scope Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="p-6 rounded-[18px] bg-[var(--t-panel)] border border-[var(--t-line)]">
              <span className="text-[11px] uppercase tracking-wider font-bold text-[var(--t-muted)] block mb-1">
                Core scope
              </span>
              <div className="font-noto-serif text-4xl sm:text-5xl font-normal text-[var(--t-ink)] my-2">
                24
              </div>
              <p className="text-xs text-[var(--t-muted)] leading-relaxed">
                Distinct reference interfaces, each designed in light and dark modes.
              </p>
            </div>

            <div className="p-6 rounded-[18px] bg-[var(--t-panel)] border border-[var(--t-line)]">
              <span className="text-[11px] uppercase tracking-wider font-bold text-[var(--t-muted)] block mb-1">
                Visual inventory
              </span>
              <div className="font-noto-serif text-4xl sm:text-5xl font-normal text-[var(--t-ink)] my-2">
                114
              </div>
              <p className="text-xs text-[var(--t-muted)] leading-relaxed">
                Themed SVG reference designs after technical refinement, including supporting and edge states.
              </p>
            </div>

            <div className="p-6 rounded-[18px] bg-[var(--t-panel)] border border-[var(--t-line)]">
              <span className="text-[11px] uppercase tracking-wider font-bold text-[var(--t-muted)] block mb-1">
                Prototype
              </span>
              <div className="font-noto-serif text-4xl sm:text-5xl font-normal text-[var(--t-ink)] my-2">
                6
              </div>
              <p className="text-xs text-[var(--t-muted)] leading-relaxed">
                Connected simulated journeys, with timeline and navigation state logic.
              </p>
            </div>
          </div>

          {/* 4 Outcome Rows */}
          <div className="divide-y divide-[var(--t-line)] mb-12">
            <div className="py-6 first:pt-0 grid grid-cols-1 md:grid-cols-12 gap-4">
              <h3 className="md:col-span-4 text-lg font-semibold text-[var(--t-ink)]">
                What is complete
              </h3>
              <p className="md:col-span-8 text-sm sm:text-base text-[var(--t-muted)] leading-relaxed">
                Product definition, information architecture, core flows, low- and high-fidelity references, brand, design system, state-driven proof of concept, technical inspection and targeted regression tests.
              </p>
            </div>

            <div className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4">
              <h3 className="md:col-span-4 text-lg font-semibold text-[var(--t-ink)]">
                What remains unvalidated
              </h3>
              <p className="md:col-span-8 text-sm sm:text-base text-[var(--t-muted)] leading-relaxed">
                Recruit two pilot participants and run a formative eight-person study; conduct manual assistive-technology tests, specialist safety/ecology review, map and GPS feasibility review, and controlled field evaluation only with suitable validated tools.
              </p>
            </div>

            <div className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4">
              <h3 className="md:col-span-4 text-lg font-semibold text-[var(--t-ink)]">
                Design hypotheses
              </h3>
              <p className="md:col-span-8 text-sm sm:text-base text-[var(--t-muted)] leading-relaxed">
                A separate synthetic scenario exercise explored clearer contingency reserve, emergency receipt and offline status distinctions. These proposed refinements are not participant findings and are not integrated into v1.1.
              </p>
            </div>

            <div className="py-6 last:pb-0 grid grid-cols-1 md:grid-cols-12 gap-4">
              <h3 className="md:col-span-4 text-lg font-semibold text-[var(--t-ink)]">
                What I learned
              </h3>
              <p className="md:col-span-8 text-sm sm:text-base text-[var(--t-muted)] leading-relaxed">
                Designing for the outdoors is fundamentally about communicating limits. A well-structured state model matters just as much as polished visual hierarchy. A successful technical test is evidence of behaviour under specified conditions, not evidence that users understand it.
              </p>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="/trailos/prototype.html"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[var(--t-ink)] text-[var(--t-bg)] text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              <span>Explore the interactive prototype</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[var(--t-line)] hover:border-[var(--t-ink)] text-sm font-semibold text-[var(--t-ink)] transition-colors"
            >
              <span>Back to top ↑</span>
            </button>
          </div>
        </section>

        {/* Next / Previous Project Navigation */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-12 mt-12 border-t border-[var(--t-line)]">
          <Link
            to="/work/physiomate"
            className="group flex items-center gap-3 text-sm font-semibold text-[var(--t-muted)] hover:text-[var(--t-ink)] transition-colors"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span>Previous: PhysioMate</span>
          </Link>

          <Link
            to="/projects"
            className="text-xs uppercase tracking-wider font-bold text-[var(--t-muted)] hover:text-[var(--t-ink)] transition-colors"
          >
            View all projects
          </Link>

          <Link
            to="/work/logicplum-future"
            className="group flex items-center gap-3 text-sm font-semibold text-[var(--t-muted)] hover:text-[var(--t-ink)] transition-colors"
          >
            <span>Next: LogicPlum Future</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Closing Quote */}
        <div className="pt-16 pb-8">
          <div className="text-xs font-bold tracking-[0.18em] uppercase text-[var(--t-muted)] mb-3">
            TrailOS / Living Atlas
          </div>
          <p className="font-noto-serif text-2xl sm:text-3xl lg:text-4xl text-[var(--t-ink)] max-w-2xl leading-snug">
            More understanding. Less assumption. A better relationship with the journey.
          </p>
        </div>
      </div>
    </article>
  );
}
