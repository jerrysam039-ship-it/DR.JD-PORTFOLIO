import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useEffect, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const SESSION_KEY = 'daisy_portfolio_intro_seen';

export function IntroLoader() {
  const reducedMotion = useReducedMotion();
  const [show, setShow] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return !sessionStorage.getItem(SESSION_KEY);
  });

  const dismiss = useCallback(() => {
    if (typeof window !== 'undefined') {
      sessionStorage.setItem(SESSION_KEY, '1');
    }
    setShow(false);
  }, []);

  useEffect(() => {
    if (!show) return;

    // Under prefers-reduced-motion: 0.3s fade only
    const duration = reducedMotion ? 300 : 2550;
    const timer = window.setTimeout(dismiss, duration);
    return () => window.clearTimeout(timer);
  }, [show, reducedMotion, dismiss]);

  if (reducedMotion) {
    return (
      <AnimatePresence>
        {show && (
          <motion.div
            aria-hidden="true"
            onClick={dismiss}
            className="intro-loader no-print fixed inset-0 z-[90] bg-[#3A0F19]"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
          />
        )}
      </AnimatePresence>
    );
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          role="presentation"
          onClick={dismiss}
          title="Click or tap to skip intro"
          className="intro-loader no-print fixed inset-0 z-[90] flex cursor-pointer flex-col items-center justify-center overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, delay: 0.45 } }}
        >
          {/* Top & Bottom spring-split curtains */}
          <motion.div
            className="absolute inset-x-0 top-0 h-1/2 bg-[#3A0F19]"
            initial={{ y: 0 }}
            exit={{
              y: '-100%',
              transition: { type: 'spring', stiffness: 120, damping: 20, mass: 1 },
            }}
          />
          <motion.div
            className="absolute inset-x-0 bottom-0 h-1/2 bg-[#3A0F19]"
            initial={{ y: 0 }}
            exit={{
              y: '100%',
              transition: { type: 'spring', stiffness: 120, damping: 20, mass: 1 },
            }}
          />

          {/* 0.0-0.6s: Fine gold grain texture fades in */}
          <motion.div
            aria-hidden="true"
            className="page-grain-overlay pointer-events-none absolute inset-0 z-[1]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.25 } }}
            transition={{ duration: 0.6 }}
          />

          {/* 0.4-1.8s: SVG JD monogram draw + fill + expanding center-out gold rule */}
          <motion.div
            className="relative z-10 flex flex-col items-center gap-4 px-6 text-center"
            exit={{
              y: -18,
              opacity: 0,
              filter: 'blur(6px)',
              transition: { duration: 0.35, ease: 'easeIn' },
            }}
          >
            <svg width="108" height="108" viewBox="0 0 108 108" fill="none">
              <motion.circle
                cx="54"
                cy="54"
                r="48"
                stroke="#C9A24A"
                strokeWidth="1.25"
                initial={{ pathLength: 0, opacity: 0.3 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.85, ease: 'easeInOut' }}
              />
              <motion.text
                x="54"
                y="64"
                textAnchor="middle"
                fill="#E6C67A"
                stroke="#E6C67A"
                strokeWidth="1"
                fontFamily="Cormorant Garamond, Georgia, serif"
                fontSize="38"
                fontWeight="600"
                letterSpacing="3"
                initial={{ strokeDasharray: 180, strokeDashoffset: 180, fillOpacity: 0 }}
                animate={{ strokeDashoffset: 0, fillOpacity: 1 }}
                transition={{
                  strokeDashoffset: { delay: 0.45, duration: 0.85, ease: 'easeOut' },
                  fillOpacity: { delay: 1.05, duration: 0.35, ease: 'easeOut' },
                }}
              >
                JD
              </motion.text>
            </svg>

            {/* 1.4-1.8s: Expanding center-out gold rule */}
            <div className="relative h-[1.5px] w-44 overflow-hidden bg-transparent">
              <motion.div
                className="h-full w-full origin-center bg-[#C9A24A]"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 1.4, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.div
                className="absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-[#FBF7F0] to-transparent"
                initial={{ x: -64, opacity: 0 }}
                animate={{ x: 200, opacity: [0, 0.85, 0] }}
                transition={{ delay: 1.45, duration: 0.45, ease: 'easeInOut' }}
              />
            </div>

            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.45 }}
              className="text-[11px] uppercase tracking-[0.28em] text-[#E6C67A]"
            >
              Dr. J. Josephine Daisy
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
