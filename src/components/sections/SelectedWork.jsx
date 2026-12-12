import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import ScrollReveal from '../ui/ScrollReveal';
import { ProjectBentoGrid } from '../ui/ProjectBentoCard';
import { publicProjects } from '../../data/portfolio';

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

        {/* Shared Asymmetric Bento-Style Project Grid */}
        <ProjectBentoGrid items={publicProjects} />
      </div>
    </section>
  );
}
