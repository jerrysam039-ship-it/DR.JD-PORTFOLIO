import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { profile } from '../../data/profile';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { SocialIcon } from '../ui/SocialIcon';

export function Footer() {
  const [showTop, setShowTop] = useState(false);
  const [logoVisible, setLogoVisible] = useState(false);
  const logoRef = useRef<HTMLDivElement>(null);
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

  useEffect(() => {
    if (reducedMotion) {
      setLogoVisible(true);
      return;
    }
    const el = logoRef.current;
    if (!el) return;

    const safety = window.setTimeout(() => setLogoVisible(true), 3000);
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setLogoVisible(true);
          window.clearTimeout(safety);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => {
      window.clearTimeout(safety);
      observer.disconnect();
    };
  }, [reducedMotion]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <footer className="bg-gradient-to-b from-[#5E1A2A] to-[#3A0F19] py-12 text-[#FBF7F0]">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-6 px-5 text-center sm:flex-row sm:px-8 sm:text-left">
        <div className="flex items-center gap-4">
          <div ref={logoRef} className="relative shrink-0 overflow-hidden rounded-[14px]">
            <svg width="46" height="46" viewBox="0 0 64 64" aria-hidden="true">
              <rect width="64" height="64" rx="14" fill="#5E1A2A" />
              <motion.rect
                x="2"
                y="2"
                width="60"
                height="60"
                rx="12"
                fill="none"
                stroke="#C9A24A"
                strokeOpacity="0.7"
                strokeWidth="1.5"
                initial={reducedMotion ? false : { pathLength: 0 }}
                animate={logoVisible ? { pathLength: 1 } : { pathLength: 0 }}
                transition={{ duration: 0.9, ease: 'easeInOut' }}
              />
              <motion.text
                x="32"
                y="42"
                textAnchor="middle"
                fill="none"
                stroke="#E6C67A"
                strokeWidth="1"
                fontFamily="'Lora', Georgia, 'Times New Roman', serif"
                fontSize="28"
                fontWeight="700"
                letterSpacing="1.5"
                initial={reducedMotion ? false : { strokeDasharray: 180, strokeDashoffset: 180 }}
                animate={logoVisible ? { strokeDashoffset: 0 } : { strokeDashoffset: 180 }}
                transition={{ duration: 0.95, ease: 'easeOut' }}
              >
                JD
              </motion.text>
              <motion.text
                x="32"
                y="42"
                textAnchor="middle"
                fill="#C9A24A"
                fontFamily="'Lora', Georgia, 'Times New Roman', serif"
                fontSize="28"
                fontWeight="700"
                letterSpacing="1.5"
                initial={reducedMotion ? false : { opacity: 0 }}
                animate={logoVisible ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.5, delay: 0.65 }}
              >
                JD
              </motion.text>
            </svg>
          </div>
          <div>
            <p className="font-display text-lg font-semibold text-[#FBF7F0]">
              Dr. J. Josephine Daisy · Principal, Loyola College of Arts and Science, Mettala
            </p>
            <p className="mt-0.5 text-xs text-[#E8DCCB]">
              © {currentYear} Dr. J. Josephine Daisy. All rights reserved.
            </p>
          </div>
        </div>

        <div className="no-print flex flex-wrap items-center justify-center gap-3">
          {profile.contact.socialLinks.map((social) => (
            <a
              key={social.key}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              title={social.label}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#C9A24A]/50 bg-[#3A0F19]/80 text-[#E6C67A] transition-colors hover:border-[#E6C67A] hover:bg-[#C9A24A] hover:text-[#3A0F19]"
            >
              <SocialIcon socialKey={social.key} className="h-4 w-4" />
            </a>
          ))}

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className={`back-to-top inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#C9A24A]/60 bg-[#3A0F19]/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#E6C67A] transition-all duration-300 hover:bg-[#C9A24A] hover:text-[#3A0F19] ${
              showTop ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
            }`}
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
