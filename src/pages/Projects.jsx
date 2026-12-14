import ScrollReveal from '../components/ui/ScrollReveal';
import StickyBackNavigation from '../components/ui/StickyBackNavigation';
import { ProjectBentoGrid } from '../components/ui/ProjectBentoCard';
import { publicProjects, personalInfo } from '../data/portfolio';

export default function Projects() {
  return (
    <div className="sticky-nav-page pt-[65px]">
      <StickyBackNavigation label="Back to overview" to="/#work" />

      <main className="pt-10 sm:pt-14 pb-20 sm:pb-28 px-4 md:px-6">
        <div className="editorial-container !px-0 md:!px-6">
          {/* Page Header */}
          <ScrollReveal className="max-w-3xl mb-12 sm:mb-16">
            <h1 className="font-redaction-35 font-normal text-[36px] sm:text-5xl lg:text-[56px] tracking-[-0.025em] text-[var(--text-primary)] leading-[1.08]">
              All{' '}
              <span className="text-[#16866B] dark:text-[#28A887]">projects</span>
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[var(--text-muted)] font-normal leading-relaxed">
              A comprehensive archive of product design work, enterprise AI platforms, mobile applications, and digital systems created by {personalInfo.name}.
            </p>
          </ScrollReveal>

          {/* Shared Asymmetric Bento-Style Project Grid */}
          <ProjectBentoGrid items={publicProjects} />
        </div>
      </main>
    </div>
  );
}
