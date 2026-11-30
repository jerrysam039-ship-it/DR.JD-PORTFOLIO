import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  theme?: 'dark' | 'light';
  id?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  theme = 'light',
  id,
}: SectionHeaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setVisible(true);
      return;
    }

    const el = containerRef.current;
    if (!el) return;

    const safetyTimer = window.setTimeout(() => setVisible(true), 4000);

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          window.clearTimeout(safetyTimer);
          observer.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -10% 0px' }
    );

    observer.observe(el);
    return () => {
      window.clearTimeout(safetyTimer);
      observer.disconnect();
    };
  }, [reducedMotion]);

  const isDark = theme === 'dark';
  const words = title.split(' ');

  return (
    <div ref={containerRef} className="mb-10 md:mb-14">
      <p
        className={`text-xs font-semibold uppercase tracking-[0.22em] ${
          isDark ? 'text-[#E6C67A]' : 'text-[#7A5812]'
        }`}
      >
        {eyebrow}
      </p>

      <h2
        id={id}
        className={`mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl md:text-[2.75rem] md:leading-[1.12] ${
          isDark ? 'text-[#FBF7F0]' : 'text-[#5E1A2A]'
        }`}
      >
        {reducedMotion ? (
          title
        ) : (
          <span className="inline-flex flex-wrap gap-x-[0.26em]">
            {words.map((word, idx) => (
              <span key={`${word}-${idx}`} className="inline-block overflow-hidden pb-1">
                <motion.span
                  className="inline-block"
                  initial={{ y: '105%', opacity: 0 }}
                  animate={visible ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0 }}
                  transition={{
                    type: 'spring',
                    stiffness: 220,
                    damping: 22,
                    delay: idx * 0.045,
                  }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </span>
        )}
      </h2>

      {subtitle && (
        <p
          className={`mt-3 max-w-2xl text-base leading-relaxed ${
            isDark ? 'text-[#FBF7F0]/80' : 'text-[#52484A]'
          }`}
        >
          {subtitle}
        </p>
      )}

      <motion.div
        aria-hidden="true"
        className="mt-5 h-[1.5px] w-24 origin-left bg-[#C9A24A]"
        initial={reducedMotion ? false : { scaleX: 0 }}
        animate={visible ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}
