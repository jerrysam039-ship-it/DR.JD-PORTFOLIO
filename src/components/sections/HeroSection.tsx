import { lazy, Suspense, useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowDown, Download, MapPin } from 'lucide-react';
import { profile } from '../../data/profile';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const HeroDotCanvas = lazy(() => import('../ui/HeroDotCanvas'));

export function HeroSection() {
  const reducedMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);
  const [typedLocation, setTypedLocation] = useState(
    reducedMotion ? profile.location : ''
  );
  const [typingDone, setTypingDone] = useState(reducedMotion);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawDriftX = useMotionValue(0);
  const rawDriftY = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, { stiffness: 150, damping: 18 });
  const rotateY = useSpring(rawRotateY, { stiffness: 150, damping: 18 });
  const driftX = useSpring(rawDriftX, { stiffness: 80, damping: 20 });
  const driftY = useSpring(rawDriftY, { stiffness: 80, damping: 20 });

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') {
      setIsDesktop(false);
      return;
    }
    const update = () => {
      const fine = window.matchMedia?.('(pointer: fine)').matches ?? false;
      setIsDesktop(fine && window.innerWidth >= 768);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [reducedMotion]);

  // Location typewriter effect with blinking cursor that disappears after completion
  useEffect(() => {
    if (reducedMotion) {
      setTypedLocation(profile.location);
      setTypingDone(true);
      return;
    }

    let idx = 0;
    let intervalId = 0;
    let endTimer = 0;

    const startDelay = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        idx += 1;
        setTypedLocation(profile.location.slice(0, idx));
        if (idx >= profile.location.length) {
          window.clearInterval(intervalId);
          endTimer = window.setTimeout(() => setTypingDone(true), 600);
        }
      }, 28);
    }, 950);

    return () => {
      window.clearTimeout(startDelay);
      window.clearInterval(intervalId);
      window.clearTimeout(endTimer);
    };
  }, [reducedMotion]);

  const onHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!isDesktop) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - rect.left) / rect.width - 0.5;
    const dy = (e.clientY - rect.top) / rect.height - 0.5;
    rawRotateY.set(dx * 12); // max 6 deg
    rawRotateX.set(-dy * 12);
    rawDriftX.set(dx * -16);
    rawDriftY.set(dy * -12);
  };

  const onHeroMouseLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    rawDriftX.set(0);
    rawDriftY.set(0);
  };

  const nameWords = profile.name.split(' ');
  let charOffset = 0;

  return (
    <section
      id="hero"
      onMouseMove={onHeroMouseMove}
      onMouseLeave={onHeroMouseLeave}
      className="relative overflow-hidden bg-[#3A0F19] py-20 text-[#FBF7F0] md:py-28 lg:py-32"
    >
      {/* Dot-grid canvas: slow dolly-in 1.08 -> 1 over 6s + mouse drift on desktop only */}
      <motion.div
        aria-hidden="true"
        initial={reducedMotion || !isDesktop ? false : { scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 6, ease: 'easeOut' }}
        style={isDesktop ? { x: driftX, y: driftY } : undefined}
        className="pointer-events-none absolute inset-0"
      >
        <Suspense fallback={null}>
          <HeroDotCanvas />
        </Suspense>
      </motion.div>

      <div className="relative z-10 mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left: "The Arrival" */}
        <div className="lg:col-span-7">
          <motion.p
            initial={reducedMotion ? false : { opacity: 0, letterSpacing: '0.4em' }}
            animate={{ opacity: 1, letterSpacing: '0.2em' }}
            transition={{ duration: 1.2, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-xs font-semibold uppercase text-[#C9A24A]"
          >
            {profile.credentials}
          </motion.p>

          {/* Name letters rise from clip-path mask, 45ms per letter + gold light sweep */}
          <h1 className="relative mt-4 font-display text-[clamp(2.75rem,7vw,6rem)] font-bold leading-[1.05] tracking-[-0.01em] text-[#FBF7F0]">
            {reducedMotion ? (
              profile.name
            ) : (
              <span
                aria-label={profile.name}
                className="relative inline-flex flex-wrap gap-x-[0.26em] overflow-hidden"
              >
                {nameWords.map((word, wIdx) => {
                  const wordStart = charOffset;
                  charOffset += word.length + 1;
                  return (
                    <span key={`${word}-${wIdx}`} className="inline-block whitespace-nowrap">
                      {word.split('').map((char, cIdx) => (
                        <motion.span
                          key={`${char}-${cIdx}`}
                          aria-hidden="true"
                          initial={{
                            opacity: 0,
                            y: '75%',
                            clipPath: 'inset(0% 0% 100% 0%)',
                          }}
                          animate={{
                            opacity: 1,
                            y: '0%',
                            clipPath: 'inset(0% 0% 0% 0%)',
                          }}
                          transition={{
                            duration: 0.45,
                            delay: 0.12 + (wordStart + cIdx) * 0.045,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="inline-block"
                        >
                          {char}
                        </motion.span>
                      ))}
                    </span>
                  );
                })}
                <span
                  aria-hidden="true"
                  className="animate-gold-sweep pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-[#E6C67A]/40 to-transparent"
                />
              </span>
            )}
          </h1>

          {/* Thin gold rule under name */}
          <motion.div
            aria-hidden="true"
            initial={reducedMotion ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.85, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 h-[1.5px] w-32 origin-left bg-[#C9A24A]"
          />

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 font-display text-xl font-medium text-[#E8DCCB] sm:text-2xl"
          >
            {profile.title}
          </motion.p>

          <p className="mt-3 inline-flex min-h-[24px] items-center gap-2 text-sm text-[#E8DCCB]">
            <MapPin className="h-4 w-4 shrink-0 text-[#C9A24A]" aria-hidden="true" />
            <span>
              {typedLocation}
              {!typingDone && (
                <span
                  aria-hidden="true"
                  className="ml-0.5 inline-block h-4 w-[2px] animate-pulse bg-[#C9A24A] align-middle"
                />
              )}
            </span>
          </p>

          {/* Buttons spring in last with single shimmer across each */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              type: 'spring',
              stiffness: 180,
              damping: 18,
              delay: 1.2,
            }}
            className="no-print mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#featured-research"
              className="relative inline-flex min-h-[44px] items-center gap-2.5 overflow-hidden rounded-full bg-[#C9A24A] px-6 py-3 text-sm font-semibold text-[#3A0F19] shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#E6C67A]"
            >
              <span>View Featured Research</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
              {!reducedMotion && (
                <span
                  aria-hidden="true"
                  className="animate-cta-shimmer pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-transparent via-white/55 to-transparent"
                />
              )}
            </a>

            <a
              href={profile.cvUrl}
              download
              className="relative inline-flex min-h-[44px] items-center gap-2.5 overflow-hidden rounded-full border border-[#C9A24A]/65 bg-[#5E1A2A]/60 px-6 py-3 text-sm font-semibold text-[#FBF7F0] transition-colors duration-200 hover:border-[#E6C67A] hover:bg-[#5E1A2A]"
            >
              <Download className="h-4 w-4 text-[#E6C67A]" aria-hidden="true" />
              <span>Download CV (PDF)</span>
              {!reducedMotion && (
                <span
                  aria-hidden="true"
                  className="animate-cta-shimmer pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-transparent via-[#E6C67A]/35 to-transparent"
                />
              )}
            </a>
          </motion.div>
        </div>

        {/* Right: Portrait slides in from right, blur 16px -> 0, scale 0.94 -> 1 (NO ring, border, or glow) */}
        <motion.div
          initial={
            reducedMotion
              ? false
              : { opacity: 0, x: 36, scale: 0.94, filter: 'blur(16px)' }
          }
          animate={{ opacity: 1, x: 0, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1.4, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center lg:col-span-5 lg:justify-end"
        >
          <motion.div
            style={
              isDesktop
                ? { rotateX, rotateY, transformPerspective: 900 }
                : undefined
            }
            className="h-64 w-64 overflow-hidden rounded-2xl sm:h-80 sm:w-80"
          >
            <img
              src={profile.portraitUrl}
              alt={profile.portraitAlt}
              width={320}
              height={320}
              className="h-full w-full object-cover object-top"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
