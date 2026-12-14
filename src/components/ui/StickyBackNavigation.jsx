import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

/**
 * Reusable sticky back navigation bar placed directly beneath the fixed header
 * on internal portfolio pages (All Projects & individual case studies).
 */
export default function StickyBackNavigation({
  label = 'All projects',
  to = '/projects',
}) {
  return (
    <div className="sticky top-[65px] z-40 w-full border-b border-black/[0.06] dark:border-white/[0.08] bg-[rgba(255,255,255,0.8)] dark:bg-[rgba(8,11,10,0.8)] backdrop-blur-[20px] backdrop-saturate-[150%] transition-colors duration-200">
      <nav
        aria-label="Back navigation"
        className="editorial-container h-12 flex items-center"
      >
        <Link
          to={to}
          className="inline-flex items-center gap-2 min-h-[44px] py-2 pr-3 -ml-1 pl-1 rounded-md font-sans text-[14px] font-medium text-[var(--text-muted)] hover:text-[#16866B] transition-colors duration-200 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16866B] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)]"
        >
          <ArrowLeft
            size={15}
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:-translate-x-1 motion-reduce:transform-none"
          />
          <span>{label}</span>
        </Link>
      </nav>
    </div>
  );
}
