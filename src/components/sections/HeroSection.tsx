import { lazy, Suspense, useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowDown, Download, MapPin } from 'lucide-react';
import { profile } from '../../data/profile';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const HeroDotCanvas = lazy(() => import('../ui/HeroDotCanvas'));

export function HeroSection() {
  const reducedMotion = useReducedMotion();
  const [desktopTilt, setDesktopTilt] = useState(false);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 150, damping: 18 });
  const rotateY = useSpring(rawRotateY, { stiffness: 150, damping: 18 });

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') {
      setDesktopTilt(false);
      return;
    }
    const update = () => {
      const fine = window.matchMedia?.('(pointer: fine)').matches ?? false;
      setDesktopTilt(fine && window.innerWidth >= 768);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [reducedMotion]);

  const onHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!desktopTilt) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - rect.left) / rect.width - 0.5;
    const dy = (e.clientY - rect.top) / rect.height - 0.5;
    rawRotateY.set(dx * 12); // max 6 degrees
    rawRotateX.set(-dy * 12);
  };

  const onHeroMouseLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  const nameLetters = profile.name.split('');

  return (
    <section
      id="hero"
      onMouseMove={onHeroMouseMove}
      onMouseLeave={onHeroMouseLeave}
      className="relative overflow-hidden bg-[#3A0F19] py-20 text-[#FBF7F0] md:py-28 lg:py-32"
    >
      <Suspense fallback={null}>
        <HeroDotCanvas />
      </Suspense>

      <div className="relative z-10 mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left: Editorial Intro */}
        <div className="lg:col-span-7">
          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="text-xs font-semibold uppercase tracking-[0.24em] text-[#E6C67A]"
          >
            {profile.credentials}
          </motion.p>

          <h1 className="relative mt-4 overflow-hidden font-display text-4xl font-semibold leading-[1.08] tracking-tight text-[#FBF7F0] sm:text-5xl md:text-6xl">
            {reducedMotion ? (
              profile.name
            ) : (
              <span aria-label={profile.name} className="relative inline-block overflow-hidden">
                {nameLetters.map((char, idx) => (
                  <motion.span
                    key={`${char}-${idx}`}
                    aria-hidden="true"
                    initial={{ opacity: 0, y: '100%' }}
                    animate={{ opacity: 1, y: '0%' }}
                    transition={{
                      duration: 0.48,
                      delay: 0.1 + idx * 0.022,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-block whitespace-pre"
                  >
                    {char}
                  </motion.span>
                ))}
                {/* Soft gold light sweep once after letters land */}
                <span
                  aria-hidden="true"
                  className="animate-gold-sweep pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-[#E6C67A]/35 to-transparent"
                />
              </span>
            )}
          </h1>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.55 }}
            className="mt-5 font-display text-xl font-medium text-[#E6C67A] sm:text-2xl"
          >
            {profile.title}
          </motion.p>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.68 }}
            className="mt-3 inline-flex items-center gap-2 text-sm text-[#FBF7F0]/85"
          >
            <MapPin className="h-4 w-4 text-[#C9A24A]" aria-hidden="true" />
            <span>{profile.location}</span>
          </motion.p>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="no-print mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#featured-research"
              className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full bg-[#C9A24A] px-6 py-3 text-sm font-semibold text-[#3A0F19] shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#E6C67A]"
            >
              <span>View Featured Research</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={profile.cvUrl}
              download
              className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-[#C9A24A]/65 bg-[#5E1A2A]/60 px-6 py-3 text-sm font-semibold text-[#FBF7F0] transition-colors duration-200 hover:border-[#E6C67A] hover:bg-[#5E1A2A]"
            >
              <Download className="h-4 w-4 text-[#E6C67A]" aria-hidden="true" />
              <span>Download CV (PDF)</span>
            </a>
          </motion.div>
        </div>

        {/* Right: Clean portrait with NO gold ring, border, outline, or glow */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center lg:col-span-5 lg:justify-end"
        >
          <motion.div
            style={
              desktopTilt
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
