import { ArrowUp } from 'lucide-react';
import { useEffect, useState } from 'react';
import { profile } from '../../data/profile';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function Footer() {
  const [showTop, setShowTop] = useState(false);
  const reducedMotion = useReducedMotion();
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 520);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <footer className="bg-gradient-to-b from-[#5E1A2A] to-[#3A0F19] py-12 text-[#FBF7F0]">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-6 px-5 text-center sm:flex-row sm:px-8 sm:text-left">
        <div className="flex items-center gap-4">
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C9A24A]/60 font-display text-lg font-bold tracking-wider text-[#E6C67A]">
            {profile.monogram}
          </span>
          <div>
            <p className="font-display text-lg font-semibold text-[#FBF7F0]">
              Dr. J. Josephine Daisy · Principal, Loyola College of Arts and Science, Mettala
            </p>
            <p className="mt-0.5 text-xs text-[#FBF7F0]/75">
              © {currentYear} Dr. J. Josephine Daisy. All rights reserved.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className={`back-to-top no-print inline-flex items-center gap-2 rounded-full border border-[#C9A24A]/60 bg-[#3A0F19]/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#E6C67A] transition-all duration-300 hover:bg-[#C9A24A] hover:text-[#3A0F19] ${
            showTop ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
          }`}
        >
          <span>Back to Top</span>
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
