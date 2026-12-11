import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Bookmark, Compass, UserRound } from 'lucide-react';
import Button from '../components/ui/Button';
import ScrollReveal, { ScrollRevealItem } from '../components/ui/ScrollReveal';
import { projects } from '../data/portfolio';

const navora = projects.find((project) => project.id === 'navora');
const bodyText = 'text-base leading-relaxed text-[var(--text-muted)] sm:text-lg';

const destinations = [
  { title: 'Discover', icon: Compass, description: 'Find a trail by location or difficulty, inspect the route, or start exploring a new one.' },
  { title: 'Saved', icon: Bookmark, description: 'Return to bookmarked trails, simulated offline maps, and private contribution drafts.' },
  { title: 'Profile', icon: UserRound, description: 'Review activity and discoveries, manage preferences, and preview public attribution.' },
];

const journeys = [
  {
    title: 'Find a trail and prepare',
    path: 'Discover → Trek Details → Trail Map',
    description: 'Start with difficulty, distance, and duration. Open the route, gear, and rules tabs for preparation details, then inspect points of interest and the elevation profile on the map.',
  },
  {
    title: 'Record and review a trek',
    path: 'Live Recording → Trek Summary',
    description: 'Simulate a trek on a known route or explore an unlisted one. Pause, resume, add notes or discovery markers, then finish to review the recorded activity.',
  },
  {
    title: 'Contribute a trail',
    path: 'Trek Summary → Private draft → Trail Editor',
    description: 'Create a private draft from the activity, add details and media, then choose whether to submit it. The public author profile only shows approved trails.',
  },
];

const screens = [
  { title: 'Discover', file: 'discover', height: 883, alt: 'Trail search, difficulty filters, and the Explore a new trail action' },
  { title: 'Trek Details', file: 'trek-details', height: 844, alt: 'Misty ridge trail details with distance, altitude, duration, and preparation tabs' },
  { title: 'Trail Map', file: 'trail-map', height: 844, alt: 'Topographic route with points of interest, elevation profile, and map controls' },
  { title: 'Live Recording', file: 'live-recording', height: 844, alt: 'Simulated trek recording with elapsed time, route metrics, and recording controls' },
  { title: 'Trek Summary', file: 'trek-summary', height: 844, alt: 'Completed trek summary with the recorded route and activity metrics' },
  { title: 'Trail Editor', file: 'trail-editor', height: 844, alt: 'Trail contribution editor with Details, Media, and Review steps' },
  { title: 'Saved', file: 'saved', height: 585, alt: 'Saved screen with Bookmarks, Offline, and Drafts tabs' },
  { title: 'Profile', file: 'profile', height: 585, alt: 'Personal profile with activity metrics, discoveries, and preferences' },
  { title: 'Public Author Profile', file: 'public-author', height: 585, alt: 'Public contributor profile with author attribution and tabs for published trails and photos' },
];

const swatches = [
  { name: 'Forest canvas', value: '#0F130F', ink: '#F6F6EF' },
  { name: 'Limestone canvas', value: '#F6F6EF', ink: '#181D1A' },
  { name: 'Signal lime', value: '#C8E85B', ink: '#0F130F' },
];

function Section({ id, label, title, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="grid gap-7 border-t border-[var(--border)] py-14 sm:py-20 md:grid-cols-[minmax(0,1fr)_minmax(0,2.1fr)] md:gap-12">
      <ScrollReveal container>
        <ScrollRevealItem className="mb-3 text-sm font-medium text-[var(--text-muted)]">{label}</ScrollRevealItem>
        <ScrollRevealItem>
          <h2 id={`${id}-title`} className="max-w-md text-3xl font-semibold leading-[1.12] tracking-tight sm:text-4xl">{title}</h2>
        </ScrollRevealItem>
      </ScrollReveal>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

function LivePrototypeButton() {
  return (
    <Button href={navora.liveUrl} size="lg">
      Open live prototype <ArrowUpRight size={17} aria-hidden="true" />
    </Button>
  );
}

export default function NavoraCaseStudy() {
  return (
    <main className="editorial-container pb-12 pt-28 sm:pt-36">
      <article aria-labelledby="navora-title">
        <ScrollReveal>
          <Link to="/projects" className="inline-flex items-center gap-2 rounded-sm text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]">
            <ArrowLeft size={16} aria-hidden="true" /> All projects
          </Link>
        </ScrollReveal>

        <header className="grid items-center gap-10 pb-12 pt-9 sm:pb-16 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
          <ScrollReveal container>
            <ScrollRevealItem className="mb-4 text-sm font-medium text-[var(--text-muted)]">{navora.category}</ScrollRevealItem>
            <ScrollRevealItem>
              <h1 id="navora-title" className="text-6xl font-semibold leading-none tracking-[-0.075em] sm:text-7xl lg:text-8xl">{navora.title}</h1>
            </ScrollRevealItem>
            <ScrollRevealItem className="mt-4 text-2xl font-medium tracking-tight sm:text-3xl">{navora.subtitle}</ScrollRevealItem>
            <ScrollRevealItem className={`mt-5 max-w-md ${bodyText}`}>{navora.overview}</ScrollRevealItem>
            <ScrollRevealItem className="mt-7"><LivePrototypeButton /></ScrollRevealItem>
          </ScrollReveal>
          <ScrollReveal>
            <img src={navora.image} alt="Navora Discover screen on a handheld phone beside the tagline Adventure, simplified." width="1200" height="900" fetchpriority="high" className="block w-full rounded-[24px] bg-[#0F130F]" />
          </ScrollReveal>
        </header>

        <ScrollReveal container className="grid gap-5 border-y border-[var(--border)] py-6 sm:grid-cols-3">
          {[
            ['Role', navora.role],
            ['Scope', 'Strategy, UX, UI and design system'],
            ['Deliverable', 'Functional mobile-first web prototype'],
          ].map(([label, value]) => (
            <ScrollRevealItem key={label}>
              <p className="text-sm text-[var(--text-muted)]">{label}</p>
              <p className="mt-1 font-medium">{value}</p>
            </ScrollRevealItem>
          ))}
        </ScrollReveal>
        <ScrollReveal>
          <nav aria-label="Case study sections" className="flex flex-wrap gap-x-6 gap-y-3 py-6 text-sm font-medium text-[var(--text-muted)]">
            {[
              ['origin', 'Project origin'],
              ['strategy', 'Strategy'],
              ['journeys', 'User journeys'],
              ['system', 'Design system'],
              ['screens', 'Screens'],
              ['validation', 'Validation'],
            ].map(([id, label]) => (
              <a key={id} href={`#${id}`} className="rounded-sm underline-offset-4 hover:text-[var(--text-primary)] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]">{label}</a>
            ))}
          </nav>
        </ScrollReveal>

        <Section id="origin" label="Project origin" title="Questions that stayed with me after a trek">
          <ScrollReveal container className={`max-w-[62ch] space-y-4 ${bodyText}`}>
            <ScrollRevealItem as="p">Navora started with my own trekking experiences. On unfamiliar trails, I had to piece together where the route went, whether water would be available, and what I needed to carry. I sometimes learned about a viewpoint or spur trail only after I’d passed it.</ScrollRevealItem>
            <ScrollRevealItem as="p">Those moments shaped the brief. I wanted one place to prepare for a trek, make sense of the route, and keep a record of what I found along the way.</ScrollRevealItem>
          </ScrollReveal>
        </Section>

        <Section id="problem" label="Problem discovery" title="Preparation takes too many separate checks">
          <ScrollReveal className={`max-w-[62ch] ${bodyText}`}>
            <p>Trail descriptions, maps, gear notes, and local rules can live in separate places. A route line gives direction, while water availability, terrain changes, and gear requirements need context of their own. My trekking experiences informed this problem framing.</p>
          </ScrollReveal>
        </Section>

        <Section id="strategy" label="Product strategy" title="Three jobs defined the MVP">
          <ScrollReveal container className={`max-w-[62ch] space-y-4 ${bodyText}`}>
            <ScrollRevealItem as="p">I prioritised finding and preparing for a trek, recording the activity, and turning that record into a trail contribution. Each job feeds the next. The trail page carries route context into recording, and the completed activity becomes a starting point for a draft.</ScrollRevealItem>
            <ScrollRevealItem as="p">I left social feeds and extra navigation destinations out of the MVP. GPS, offline maps, emergency access, health sync, and moderation were simulated so I could test the flows without building the underlying services.</ScrollRevealItem>
          </ScrollReveal>
        </Section>

        <Section id="architecture" label="Information architecture" title="Three places to start">
          <ScrollReveal container className="grid gap-6 sm:grid-cols-3">
            {destinations.map(({ title, icon: Icon, description }) => (
              <ScrollRevealItem key={title} className="border-t border-[var(--border)] pt-4">
                <Icon size={20} className="mb-3 text-[var(--text-primary)]" aria-hidden="true" />
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">{description}</p>
              </ScrollRevealItem>
            ))}
          </ScrollReveal>
        </Section>

        <Section id="journeys" label="Core user journeys" title="From trail search to trail contribution">
          <ScrollReveal container className="space-y-6">
            {journeys.map(({ title, path, description }) => (
              <ScrollRevealItem key={title} className="border-b border-[var(--border)] pb-6 last:border-b-0 last:pb-0">
                <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
                <p className="mt-2 text-sm font-medium">{path}</p>
                <p className={`mt-2 max-w-[62ch] ${bodyText}`}>{description}</p>
              </ScrollRevealItem>
            ))}
          </ScrollReveal>
        </Section>

        <section id="system" aria-labelledby="system-title" className="border-t border-[var(--border)] py-14 sm:py-20">
          <ScrollReveal container className="max-w-2xl">
            <ScrollRevealItem className="mb-3 text-sm font-medium text-[var(--text-muted)]">Design system</ScrollRevealItem>
            <ScrollRevealItem><h2 id="system-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">A clear signal in either theme</h2></ScrollRevealItem>
            <ScrollRevealItem className={`mt-4 ${bodyText}`}>Forest and limestone surfaces keep the focus on route information. Signal lime marks primary actions, active states, and the route line in both themes.</ScrollRevealItem>
          </ScrollReveal>

          <style>{`
            @font-face {
              font-family: 'Plus Jakarta Sans';
              src: url('/navora/plus-jakarta-sans-700.woff2') format('woff2');
              font-style: normal;
              font-weight: 700;
              font-display: swap;
            }
          `}</style>

          <ScrollReveal container className="mt-8 grid gap-4 md:grid-cols-2">
            <ScrollRevealItem className="flex flex-col justify-center rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-6 sm:p-8">
              <h3 className="text-sm font-medium text-[var(--text-muted)]">Plus Jakarta Sans</h3>
              <p className="mt-3 text-[32px] font-bold leading-[1.15] tracking-[-0.025em]" style={{ fontFamily: "'Plus Jakarta Sans', Inter, sans-serif" }}>Find your next adventure.</p>
              <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">The type scale pairs a 32px display heading with 16px body text and tabular numerals for distance, altitude, and elapsed time.</p>
            </ScrollRevealItem>
            <ScrollRevealItem className="grid grid-cols-3 overflow-hidden rounded-2xl border border-[var(--border)]">
              {swatches.map(({ name, value, ink }) => (
                <div key={name} className="flex min-h-36 flex-col justify-end gap-1 p-2.5 text-[11px] sm:p-4 sm:text-sm" style={{ backgroundColor: value, color: ink }}>
                  <span className="font-semibold">{name}</span>
                  <span>{value}</span>
                </div>
              ))}
            </ScrollRevealItem>
          </ScrollReveal>
          <ScrollReveal className={`mt-6 max-w-3xl ${bodyText}`}>
            <p>A 4px spacing base, 20px screen margins, and 48px minimum touch targets guide the mobile layout. The floating navigation, filter chips, and segmented controls share pill shapes. Trek cards, maps, and charts use the 24px card radius.</p>
          </ScrollReveal>
          <ScrollReveal container className="mt-8 grid grid-cols-2 gap-3 sm:gap-6">
            {['dark', 'light'].map((theme) => (
              <ScrollRevealItem key={theme}>
                <figure>
                  <img src={`/navora/discover-${theme}.jpg`} alt={`Navora Discover in ${theme} mode showing the same search, filters, and navigation`} width="388" height="585" loading="lazy" decoding="async" className="mx-auto w-full max-w-[340px] rounded-2xl border border-[var(--border)]" />
                  <figcaption className="mt-3 text-center text-sm capitalize text-[var(--text-muted)]">{theme} theme</figcaption>
                </figure>
              </ScrollRevealItem>
            ))}
          </ScrollReveal>
        </section>

        <section id="screens" aria-labelledby="screens-title" className="border-t border-[var(--border)] py-14 sm:py-20">
          <ScrollReveal container>
            <ScrollRevealItem className="mb-3 text-sm font-medium text-[var(--text-muted)]">Interface design</ScrollRevealItem>
            <ScrollRevealItem><h2 id="screens-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">Nine screens from the live prototype</h2></ScrollRevealItem>
          </ScrollReveal>
          <div className="mt-8 space-y-8 sm:space-y-10">
            {[screens.slice(0, 3), screens.slice(3, 6), screens.slice(6)].map((row) => (
              <ScrollReveal key={row[0].file} container className="grid gap-7 sm:grid-cols-3 sm:gap-5 lg:gap-8">
                {row.map(({ title, file, height, alt }) => (
                  <ScrollRevealItem key={file}>
                    <figure className="mx-auto max-w-[340px]">
                      <img src={`/navora/${file}.jpg`} alt={alt} width="388" height={height} loading="lazy" decoding="async" className="w-full rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)]" />
                      <figcaption className="mt-3 text-sm font-medium">{title}</figcaption>
                    </figure>
                  </ScrollRevealItem>
                ))}
              </ScrollReveal>
            ))}
          </div>
        </section>

        <Section id="decisions" label="Key design decisions" title="Give each moment its own controls">
          <ScrollReveal container className="space-y-6">
            {[
              ['Keep navigation contextual', 'Discover, Saved, and Profile cover the main destinations. During active recording the bottom bar is hidden, keeping Pause/Resume and Stop in focus. Finishing the activity requires confirmation.'],
              ['Separate the activity from the contribution', 'A completed trek remains in the activity record. The editor creates a separate private draft, saves progress locally, and recovers the current step on reload. Submission is an explicit review action.'],
              ['Reveal preparation details as needed', 'Trek Details gives distance, altitude, and duration immediate visibility. Route, Gear, and Rules each have a tab so preparation details stay easy to find without crowding the overview.'],
            ].map(([title, description]) => (
              <ScrollRevealItem key={title}>
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className={`mt-1 max-w-[62ch] ${bodyText}`}>{description}</p>
              </ScrollRevealItem>
            ))}
          </ScrollReveal>
        </Section>

        <Section id="development" label="Development" title="From screen concepts to working flows">
          <ScrollReveal container className={`max-w-[62ch] space-y-4 ${bodyText}`}>
            <ScrollRevealItem as="p">I translated the screen references into a React and TypeScript prototype built with Vite. Shared CSS tokens carry typography, spacing, and colour across routes. Browser-local storage and IndexedDB persist settings, activity, and drafts.</ScrollRevealItem>
            <ScrollRevealItem as="p">Making the flows interactive exposed transitions that static screens could only imply, including resuming a draft, recovering from an invalid trail link, and pausing or finishing an active recording.</ScrollRevealItem>
          </ScrollReveal>
        </Section>

        <Section id="validation" label="Validation" title="How the prototype was validated">
          <ScrollReveal container className="space-y-5">
            <ScrollRevealItem as="p" className={bodyText}>The expert heuristic inspection covered nine primary screens and Profile sub-views. It assessed system feedback, recovery, and consistency. Participant testing remains open.</ScrollRevealItem>
            <ScrollRevealItem as="p" className={bodyText}>Chromium validation passed 12 feature suites and six end-to-end journeys. The responsive matrix covered five viewports from 320px to 1440px in both themes. Two verified fixes restored the editor step after reload and provided a recovery action for invalid trail links.</ScrollRevealItem>
            <ScrollRevealItem className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5 sm:p-7">
              <p className="text-sm font-medium text-[var(--text-muted)]">Raw initial-route JavaScript</p>
              <p className="my-2 text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl">633.44 kB → 323.37 kB</p>
              <p className="text-sm leading-relaxed text-[var(--text-muted)]">Route-level code splitting reduced the raw JavaScript for Discover by approximately 49%.</p>
            </ScrollRevealItem>
          </ScrollReveal>
        </Section>

        <Section id="outcome" label="Final outcome" title="A working prototype for the full trek journey">
          <ScrollReveal container className="space-y-5">
            <ScrollRevealItem as="p" className={bodyText}>The prototype connects preparation, activity, and contribution in one journey. Keeping the activity and draft separate made privacy and recovery decisions easier to explain at each step.</ScrollRevealItem>
            <ScrollRevealItem as="p" className={bodyText}>Data stays in the browser. GPS, offline maps, health sync, emergency features, and publication moderation are simulations. The prototype is for exploring the design and should never be relied on for wilderness navigation or emergencies.</ScrollRevealItem>
            <ScrollRevealItem as="p" className={bodyText}>Future work includes testing preparation and recording with trekkers, checking Safari and Firefox, and validating route and water-source data before any field use.</ScrollRevealItem>
            <ScrollRevealItem><LivePrototypeButton /></ScrollRevealItem>
          </ScrollReveal>
        </Section>
      </article>
    </main>
  );
}
