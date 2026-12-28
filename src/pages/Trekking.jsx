import ScrollReveal from '../components/ui/ScrollReveal';
import StickyBackNavigation from '../components/ui/StickyBackNavigation';

export default function Trekking() {
  return (
    <div className="sticky-nav-page pt-[65px]">
      <StickyBackNavigation label="Back to About" to="/#about" />

      <main className="pt-10 sm:pt-14 pb-20 sm:pb-28 px-4 md:px-6">
        <div className="editorial-container !px-0 md:!px-6">
          <ScrollReveal className="max-w-3xl mb-12 sm:mb-14">
            <h1 className="font-redaction-35 font-normal text-[36px] sm:text-5xl lg:text-[56px] tracking-[-0.025em] text-[var(--text-primary)] leading-[1.08]">
              Trekking{' '}
              <span className="text-[#16866B] dark:text-[#28A887]">stories</span>
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[var(--text-muted)] font-normal leading-relaxed">
              A dedicated space for upcoming trail notes, reflections, and photography.
            </p>
          </ScrollReveal>

          <ScrollReveal>
            <div className="rounded-[24px] p-8 sm:p-12 bg-[#F0F2F0] dark:bg-[#191C1A] border border-black/[0.06] dark:border-white/[0.08]">
              <div className="max-w-xl">
                <p className="font-sans text-xs font-semibold tracking-[0.08em] uppercase text-[#16866B] dark:text-[#28A887]">
                  Coming soon
                </p>
                <h2 className="mt-3 font-redaction-35 font-normal text-[28px] sm:text-[34px] tracking-[-0.02em] leading-[1.12] text-[var(--text-primary)]">
                  Stories in progress
                </h2>
                <p className="mt-4 font-sans text-base text-[var(--text-muted)] leading-relaxed">
                  Entries and photographs will be added here soon.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </main>
    </div>
  );
}
