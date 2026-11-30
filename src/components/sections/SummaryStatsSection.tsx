import { motion } from 'framer-motion';
import { Briefcase, MapPin } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { profile } from '../../data/profile';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { AnimatedCounter } from '../ui/AnimatedCounter';
import { SectionHeader } from '../ui/SectionHeader';

function StatTile({
  value,
  suffix,
  label,
  delayIdx,
}: {
  value: number;
  suffix?: string;
  label: string;
  delayIdx: number;
}) {
  const reducedMotion = useReducedMotion();
  const [swept, setSwept] = useState(false);

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.55,
        delay: reducedMotion ? 0 : delayIdx * 0.09,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative overflow-hidden px-4 py-6 text-center"
    >
      <div className="font-display text-4xl font-bold text-[#3A0F19] sm:text-[2.65rem]">
        <AnimatedCounter
          value={value}
          suffix={suffix}
          durationMs={2000}
          onSettled={() => setSwept(true)}
        />
      </div>
      <p className="mt-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#52484A]">
        {label}
      </p>
      {/* Single gold line sweep across tile once counter settles */}
      {!reducedMotion && swept && (
        <motion.div
          aria-hidden="true"
          initial={{ x: '-100%', opacity: 0.9 }}
          animate={{ x: '110%', opacity: 0 }}
          transition={{ duration: 0.75, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#C9A24A] to-transparent"
        />
      )}
    </motion.div>
  );
}

export function SummaryStatsSection() {
  const reducedMotion = useReducedMotion();
  const summaryRef = useRef<HTMLDivElement>(null);
  const [summaryVisible, setSummaryVisible] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setSummaryVisible(true);
      return;
    }
    const el = summaryRef.current;
    if (!el) return;

    const safety = window.setTimeout(() => setSummaryVisible(true), 3000);
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setSummaryVisible(true);
          window.clearTimeout(safety);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => {
      window.clearTimeout(safety);
      observer.disconnect();
    };
  }, [reducedMotion]);

  return (
    <section id="summary" className="bg-[#FBF7F0] py-20 text-[#1F1A1B] md:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeader
          eyebrow="PROFESSIONAL SUMMARY"
          title="Academic Leadership & Research Profile"
          theme="light"
        />

        {/* #2 Summary "The Narrative": masked progressive reveal + gold underline drawing under highlights */}
        <div ref={summaryRef} className="max-w-[65ch]">
          <motion.p
            initial={
              reducedMotion
                ? false
                : { opacity: 0.01, clipPath: 'inset(0% 0% 100% 0%)' }
            }
            animate={
              summaryVisible
                ? { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }
                : { opacity: 0.01, clipPath: 'inset(0% 0% 100% 0%)' }
            }
            transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
            className="font-sans text-base font-normal leading-[1.7] text-[#1F1A1B] md:text-[1.0625rem]"
          >
            {profile.summarySegments.map((seg, idx) =>
              seg.highlight ? (
                <strong key={idx} className="relative inline font-semibold text-[#5E1A2A]">
                  <span>{seg.text}</span>
                  <motion.span
                    aria-hidden="true"
                    initial={reducedMotion ? false : { scaleX: 0 }}
                    animate={summaryVisible ? { scaleX: 1 } : { scaleX: 0 }}
                    transition={{
                      duration: 0.55,
                      delay: reducedMotion ? 0 : 0.35 + idx * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-block h-[1.5px] w-full origin-left bg-[#C9A24A] align-baseline"
                    style={{ display: 'inline', borderBottom: '1.5px solid #C9A24A' }}
                  />
                </strong>
              ) : (
                <span key={idx}>{seg.text}</span>
              )
            )}
          </motion.p>
        </div>

        {/* #3 Stats "Accumulation" */}
        <div className="mt-14 grid grid-cols-2 divide-y divide-[#C9A24A]/35 border-y border-[#C9A24A]/40 sm:grid-cols-3 lg:grid-cols-6 lg:divide-x lg:divide-y-0">
          {profile.stats.map((stat, idx) => (
            <StatTile
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              delayIdx={idx}
            />
          ))}
        </div>

        {/* #4 Current Position "The Present": slides from left + pulsing gold glow along left edge */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, x: -36 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-14 overflow-hidden rounded-xl border border-[#C9A24A]/45 bg-[#5E1A2A] p-6 text-[#FBF7F0] shadow-lg sm:p-8"
        >
          {/* Left-edge pulsing gold bar */}
          <motion.div
            aria-hidden="true"
            animate={
              reducedMotion
                ? undefined
                : { opacity: [0.55, 1, 0.55] }
            }
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-y-0 left-0 w-1.5 bg-[#C9A24A]"
          />

          <div className="flex flex-col justify-between gap-4 pl-2 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C9A24A]">
                Current Position · {profile.currentPosition.period}
              </p>
              <h3 className="mt-2 flex items-center gap-2.5 font-display text-[clamp(1.25rem,2vw,1.6rem)] font-semibold leading-[1.3] text-[#FBF7F0]">
                <Briefcase className="h-5 w-5 text-[#C9A24A]" aria-hidden="true" />
                <span>{profile.currentPosition.role}</span>
              </h3>
              <p className="mt-2 flex items-start gap-2 text-sm text-[#E8DCCB] sm:text-base">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A24A]" aria-hidden="true" />
                <span>{profile.currentPosition.institution}</span>
              </p>
            </div>
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#C9A24A]/60 bg-[#3A0F19] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#E6C67A]">
              <span className="h-2 w-2 rounded-full bg-[#C9A24A]" aria-hidden="true" />
              Active Leadership
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
