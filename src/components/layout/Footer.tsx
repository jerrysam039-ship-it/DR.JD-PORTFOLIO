import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { BrandMark } from '../ui/BrandMark';

export function Footer() {
  const [showTop, setShowTop] = useState(false);
  const reducedMotion = useReducedMotion();
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const hero = document.getElementById('hero');
    if (!hero) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setShowTop(!entries[0]?.isIntersecting);
      },
      { threshold: 0.05 }
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <footer className="bg-gradient-to-b from-[#5E1A2A] to-[#3A0F19] py-12 text-[#FBF7F0]">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-6 px-5 text-center sm:flex-row sm:px-8 sm:text-left">
        <div className="flex items-center gap-4">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="relative shrink-0 overflow-hidden rounded-[14px]"
          >
            <BrandMark size={44} />
          </motion.div>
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
          className={`back-to-top no-print inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#C9A24A]/60 bg-[#3A0F19]/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#E6C67A] transition-all duration-300 hover:bg-[#C9A24A] hover:text-[#3A0F19] ${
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
