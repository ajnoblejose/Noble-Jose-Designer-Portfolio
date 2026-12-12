import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import ScrollReveal, { ScrollRevealItem } from '../ui/ScrollReveal';
import { projects } from '../../data/portfolio';

const selectedProjects = ['navora', 'rental-inspect', 'seahouse-villas', 'physiomate']
  .map((id) => projects.find((project) => project.id === id))
  .filter(Boolean);

function CardCtaPill() {
  return (
    <span
      className="inline-flex items-center justify-center min-w-[44px] h-[44px] px-[12px] rounded-full border border-black/10 dark:border-white/15 bg-white/80 dark:bg-white/10 group-hover:bg-white/95 dark:group-hover:bg-white/15 group-hover:border-black/15 dark:group-hover:border-white/25 backdrop-blur-md text-[#14221D] dark:text-[#F5F5F0] shadow-xs transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
      aria-hidden="true"
    >
      <span className="hidden md:grid grid-cols-[0fr] group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr] transition-[grid-template-columns] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none">
        <span className="overflow-hidden whitespace-nowrap font-sans text-[13px] font-medium tracking-tight">
          <span className="inline-block pl-1.5 pr-2 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 delay-75 motion-reduce:transition-none">
            Read more
          </span>
        </span>
      </span>
      <ArrowRight
        size={18}
        className="flex-shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:translate-x-0.5 group-focus-visible:translate-x-0.5 motion-reduce:transform-none"
      />
    </span>
  );
}

export default function SelectedWork() {
  return (
    <section id="work" className="py-20 sm:py-28 px-4 md:px-6">
      <div className="editorial-container !px-0 md:!px-6">
        {/* Section Header */}
        <ScrollReveal className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <h2 className="font-redaction-35 font-normal text-[36px] sm:text-5xl lg:text-[56px] tracking-[-0.025em] text-[var(--text-primary)] leading-[1.08]">
              Selected{' '}
              <span className="text-[#16866B] dark:text-[#28A887]">work</span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[var(--text-muted)] font-normal leading-relaxed max-w-xl">
              A selection of projects turning complex challenges into intuitive and meaningful digital experiences.
            </p>
          </div>

          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[var(--border)] hover:border-[#16866B] text-sm font-medium text-[var(--text-primary)] hover:text-[#16866B] dark:hover:text-[#28A887] transition-all duration-200 self-start md:mt-2 group flex-shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16866B]"
            aria-label="View all projects"
          >
            <span>View all projects</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </ScrollReveal>

        {/* Asymmetric Bento-Style Project Layout */}
        <ScrollReveal
          container
          stagger={0.1}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start"
        >
          {selectedProjects.map((project, index) => {
            const isFirstFeatured = index === 0;
            const isClosingWide = index === 3;
            const isHorizontal = isFirstFeatured || isClosingWide;
            const description =
              project.id === 'navora' ? project.overview : project.subtitle;

            // Asymmetric heights for desktop while keeping mobile cleanly adaptable
            let cardSpanAndHeight =
              'md:col-span-1 min-h-[390px] md:min-h-[420px] lg:h-[420px]';
            if (isFirstFeatured) {
              cardSpanAndHeight =
                'md:col-span-2 min-h-[390px] md:min-h-0 md:h-[400px]';
            } else if (index === 2) {
              cardSpanAndHeight =
                'md:col-span-1 min-h-[390px] md:min-h-[460px] lg:h-[480px]';
            } else if (isClosingWide) {
              cardSpanAndHeight =
                'md:col-span-2 min-h-[390px] md:min-h-0 md:h-[360px]';
            }

            return (
              <ScrollRevealItem
                as="article"
                key={project.id}
                className={isHorizontal ? 'md:col-span-2' : 'md:col-span-1'}
              >
                <Link
                  to={`/work/${project.id}`}
                  data-project={project.id}
                  className={`work-bento-card group relative flex flex-col w-full rounded-[24px] p-6 md:p-8 overflow-hidden bg-[#F0F2F0] dark:bg-[#191C1A] border border-black/[0.06] dark:border-white/[0.08] active:scale-[0.99] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16866B] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] ${cardSpanAndHeight}`}
                  aria-label={`Read case study for ${project.title}`}
                >
                  {/* Layer 0: Smooth project-specific hover/tap background (400ms) */}
                  <div
                    aria-hidden="true"
                    className="work-bento-hover-bg pointer-events-none absolute inset-0 z-0 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100 transition-opacity duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                  />

                  {/* Layer 1: Subtle border highlight on hover */}
                  <div
                    aria-hidden="true"
                    className="work-bento-hover-border pointer-events-none absolute inset-0 z-[1] rounded-[24px] border opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100 transition-opacity duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                  />

                  {/* Layer 2: Subtle pixel-dot texture that gradually becomes visible (400ms) */}
                  <div
                    aria-hidden="true"
                    className="work-bento-pixel-dots pointer-events-none absolute inset-0 z-[2] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100 transition-opacity duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                  />

                  {/* Layer 3: Card Content */}
                  {isHorizontal ? (
                    <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 h-full items-stretch">
                      {/* Left Content & Bottom-Left CTA */}
                      <div className="md:col-span-6 flex flex-col justify-between h-full">
                        <div>
                          <div className="flex items-center gap-2 font-sans text-[12px] font-medium tracking-[0.08em] uppercase text-[#52655D] dark:text-[#9CA39F]">
                            <span>{project.category}</span>
                            {project.year ? <span>· {project.year}</span> : null}
                          </div>

                          <h3
                            className={`mt-2.5 font-redaction-35 font-normal tracking-[-0.02em] leading-[1.08] text-[#14221D] dark:text-[#F5F5F0] ${
                              isFirstFeatured
                                ? 'text-[28px] sm:text-[32px] lg:text-[40px]'
                                : 'text-[28px] sm:text-[32px] lg:text-[36px]'
                            }`}
                          >
                            {project.title}
                          </h3>

                          <p className="mt-2 font-sans text-[14px] md:text-[16px] font-normal leading-relaxed text-[#43544D] dark:text-[#B5BCB8] max-w-md line-clamp-3 md:line-clamp-none">
                            {description}
                          </p>
                        </div>

                        <div className="hidden md:flex items-end pt-6">
                          <CardCtaPill />
                        </div>
                      </div>

                      {/* Right Cover Image + Mobile Bottom Row */}
                      <div className="md:col-span-6 flex flex-col justify-end md:items-end md:justify-center h-full mt-auto md:mt-0 gap-3.5">
                        <div
                          className={`w-full aspect-[4/3] rounded-[16px] overflow-hidden shadow-md border border-black/[0.06] dark:border-white/[0.1] bg-[var(--bg-secondary)] transition-transform duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:-translate-y-[7px] group-focus-visible:-translate-y-[7px] motion-reduce:transform-none will-change-transform ${
                            isFirstFeatured
                              ? 'max-w-[260px] sm:max-w-[300px] md:max-w-[420px]'
                              : 'max-w-[260px] sm:max-w-[300px] md:max-w-[380px]'
                          }`}
                        >
                          <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        </div>

                        {/* Mobile Bottom-Left CTA */}
                        <div className="flex md:hidden items-center justify-start">
                          <CardCtaPill />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="relative z-10 flex flex-col justify-between h-full">
                      {/* Top Content */}
                      <div>
                        <div className="flex items-center gap-2 font-sans text-[12px] font-medium tracking-[0.08em] uppercase text-[#52655D] dark:text-[#9CA39F]">
                          <span>{project.category}</span>
                          {project.year ? <span>· {project.year}</span> : null}
                        </div>

                        <h3 className="mt-2.5 font-redaction-35 font-normal text-[28px] sm:text-[32px] lg:text-[34px] tracking-[-0.02em] leading-[1.08] text-[#14221D] dark:text-[#F5F5F0]">
                          {project.title}
                        </h3>

                        <p className="mt-2.5 font-sans text-[14px] md:text-[15px] font-normal leading-relaxed text-[#43544D] dark:text-[#B5BCB8] max-w-md">
                          {description}
                        </p>
                      </div>

                      {/* Lower Area: CTA at Bottom-Left + Framed Imagery */}
                      <div className="mt-auto pt-5 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
                        {/* CTA Bottom-Left */}
                        <div className="order-2 lg:order-1 flex-shrink-0">
                          <CardCtaPill />
                        </div>

                        {/* Cover Imagery Positioned Naturally in Lower Card */}
                        <div
                          className={`order-1 lg:order-2 w-full aspect-[4/3] rounded-[16px] overflow-hidden shadow-md border border-black/[0.06] dark:border-white/[0.1] bg-[var(--bg-secondary)] transition-transform duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:-translate-y-[7px] group-focus-visible:-translate-y-[7px] motion-reduce:transform-none will-change-transform ${
                            index === 2
                              ? 'max-w-[260px] sm:max-w-[300px] md:max-w-none lg:w-[72%] lg:ml-auto'
                              : 'max-w-[260px] sm:max-w-[300px] md:max-w-none lg:w-[66%] lg:ml-auto'
                          }`}
                        >
                          <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </Link>
              </ScrollRevealItem>
            );
          })}
        </ScrollReveal>
      </div>
    </section>
  );
}
