import { Linkedin, Instagram, ArrowUpRight } from 'lucide-react';
import ScrollReveal from '../ui/ScrollReveal';

export default function Contact() {
  return (
    <section
      id="contact"
      className="w-full bg-[#000000] dark:bg-[#FFFFFF] py-24 sm:py-32 lg:py-36 px-6 transition-colors duration-300 overflow-hidden"
    >
      <div className="editorial-container">
        <ScrollReveal className="w-full">
          {/* Section label: inherits typography from About Me label, theme-inverted */}
          <span className="text-base sm:text-lg text-neutral-400 dark:text-neutral-500 font-normal leading-relaxed mb-4 sm:mb-6 block transition-colors duration-300">
            Contact
          </span>

          {/* Main heading: Let's build something meaningful together. */}
          <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-[68px] font-bold tracking-tight text-white dark:text-[#111111] leading-[1.1] mb-8 sm:mb-10 max-w-4xl transition-colors duration-300">
            Let&apos;s build something{' '}
            <span className="text-[#785AFF] dark:text-[#5938F5] transition-colors duration-300">
              meaningful
            </span>{' '}
            together.
          </h2>

          {/* Email address: Prominently displayed and clickable with subtle underline hover */}
          <div className="mb-10 sm:mb-12">
            <a
              href="mailto:ajninck@gmail.com"
              className="text-xl sm:text-2xl md:text-3xl font-medium text-white/90 hover:text-white dark:text-[#111111]/90 dark:hover:text-[#111111] transition-colors duration-300 underline-offset-8 decoration-white/30 hover:decoration-white dark:decoration-[#111111]/30 dark:hover:decoration-[#111111] hover:underline inline-block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#785AFF] dark:focus-visible:ring-[#5938F5] rounded"
              aria-label="Send email to ajninck@gmail.com"
            >
              ajninck@gmail.com
            </a>
          </div>

          {/* Social CTA buttons: Side by side with 12px gap */}
          <div className="flex flex-wrap items-center gap-3">
            {/* LinkedIn: Primary violet-filled pill button with glow on hover */}
            <a
              href="https://www.linkedin.com/in/ajnoblejose/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#5938F5] hover:bg-[#4828E0] text-white text-sm font-medium transition-all duration-300 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_10px_24px_rgba(89,56,245,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5938F5] motion-reduce:hover:translate-y-0"
              aria-label="View LinkedIn profile (opens in new tab)"
            >
              <Linkedin size={16} className="text-white" />
              <span>LinkedIn</span>
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
              />
            </a>

            {/* Instagram: Secondary outlined pill button adapting to theme */}
            <a
              href="https://www.instagram.com/jnr.landloper/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full border border-white/20 hover:border-white/40 text-white hover:bg-white/10 dark:border-[#111111]/20 dark:hover:border-[#111111]/50 dark:text-[#111111] dark:hover:bg-[#111111]/5 text-sm font-medium transition-all duration-300 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5938F5]"
              aria-label="View Instagram profile (opens in new tab)"
            >
              <Instagram size={16} className="text-white dark:text-[#111111] transition-colors duration-300" />
              <span>Instagram</span>
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
              />
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
