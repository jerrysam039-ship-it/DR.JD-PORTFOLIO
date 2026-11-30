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

    const safetyTimer = window.setTimeout(() => setVisible(true), 3000);

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          window.clearTimeout(safetyTimer);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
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
    <div ref={containerRef} className="mb-10 overflow-hidden md:mb-14">
      {/* Eyebrow tracks in from letter-spacing 0.6em -> 0.3em (clamped safely on mobile) */}
      <motion.p
        initial={reducedMotion ? false : { opacity: 0, letterSpacing: '0.45em' }}
        animate={
          visible
            ? { opacity: 1, letterSpacing: '0.24em' }
            : { opacity: 0, letterSpacing: '0.45em' }
        }
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className={`text-xs font-semibold uppercase ${
          isDark ? 'text-[#C9A24A]' : 'text-[#5E1A2A]'
        }`}
      >
        {eyebrow}
      </motion.p>

      {/* Heading words rise through clip-path mask, 80ms stagger */}
      <h2
        id={id}
        className={`mt-2 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-semibold leading-[1.15] tracking-tight ${
          isDark ? 'text-[#FBF7F0]' : 'text-[#3A0F19]'
        }`}
      >
        {reducedMotion ? (
          title
        ) : (
          <span className="inline-flex flex-wrap gap-x-[0.26em]">
            {words.map((word, idx) => (
              <motion.span
                key={`${word}-${idx}`}
                className="inline-block pb-1"
                initial={{
                  opacity: 0,
                  y: '60%',
                  clipPath: 'inset(0% 0% 100% 0%)',
                }}
                animate={
                  visible
                    ? {
                        opacity: 1,
                        y: '0%',
                        clipPath: 'inset(0% 0% 0% 0%)',
                      }
                    : {
                        opacity: 0,
                        y: '60%',
                        clipPath: 'inset(0% 0% 100% 0%)',
                      }
                }
                transition={{
                  type: 'spring',
                  stiffness: 210,
                  damping: 22,
                  delay: idx * 0.08,
                }}
              >
                {word}
              </motion.span>
            ))}
          </span>
        )}
      </h2>

      {subtitle && (
        <p
          className={`mt-3 max-w-[65ch] text-base leading-[1.7] md:text-[1.0625rem] ${
            isDark ? 'text-[#E8DCCB]' : 'text-[#1F1A1B]'
          }`}
        >
          {subtitle}
        </p>
      )}

      {/* Gold rule grows from 0 to full width */}
      <motion.div
        aria-hidden="true"
        className="mt-5 h-[1.5px] w-full origin-left bg-gradient-to-r from-[#C9A24A] via-[#C9A24A]/55 to-transparent"
        initial={reducedMotion ? false : { scaleX: 0 }}
        animate={visible ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}
