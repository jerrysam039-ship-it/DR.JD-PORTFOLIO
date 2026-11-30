import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { featuredICCreate } from '../../data/research';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { AnimatedCounter } from '../ui/AnimatedCounter';
import { RevealBlock } from '../ui/RevealBlock';
import { SectionHeader } from '../ui/SectionHeader';

gsap.registerPlugin(ScrollTrigger);

const NodeNetworkCanvas = lazy(() => import('../ui/NodeNetworkCanvas'));

const stepLabels = [
  '01 · Title & Core Question',
  '02 · Empirical Method',
  '03 · Key Findings',
  '04 · Practical Implications',
];

export function FeaturedResearchSection() {
  const reducedMotion = useReducedMotion();
  const pinTriggerRef = useRef<HTMLDivElement>(null);
  const [isDesktop, setIsDesktop] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') {
      setIsDesktop(false);
      return;
    }
    const update = () => setIsDesktop(window.innerWidth >= 768);
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [reducedMotion]);

  // Desktop (>=768px): pinned ScrollTrigger story across the 4 steps
  useEffect(() => {
    if (reducedMotion || !isDesktop || !pinTriggerRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: pinTriggerRef.current,
        start: 'top 100px',
        end: '+=1500',
        pin: true,
        pinSpacing: true,
        scrub: 0.4,
        onUpdate: (self) => {
          const step = Math.min(3, Math.floor(self.progress * 4));
          setActiveStep(step);
        },
      });
    }, pinTriggerRef);

    return () => ctx.revert();
  }, [isDesktop, reducedMotion]);

  const usePinnedDesktop = isDesktop && !reducedMotion;

  return (
    <section
      id="featured-research"
      className="bg-[#5E1A2A] py-20 text-[#FBF7F0] md:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeader
          eyebrow={featuredICCreate.eyebrow}
          title={featuredICCreate.sessionTitle}
          subtitle={`${featuredICCreate.eventMeta} · Theme: “${featuredICCreate.eventTheme}”`}
          theme="dark"
        />

        {/* Pinned desktop container / Stacked mobile container */}
        <div ref={pinTriggerRef}>
          {/* Key Statistics: trigger when their step enters on desktop (or on scroll on mobile) */}
          <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featuredICCreate.statistics.map((stat, idx) => (
              <div
                key={stat.label}
                className={`rounded-xl border bg-[#3A0F19]/80 p-5 transition-colors duration-300 ${
                  usePinnedDesktop && activeStep >= idx
                    ? 'border-[#C9A24A]/70'
                    : 'border-[#C9A24A]/35'
                }`}
              >
                <div className="font-display text-3xl font-bold text-[#C9A24A] sm:text-4xl">
                  <AnimatedCounter
                    value={stat.value}
                    decimals={stat.decimals}
                    prefix={stat.prefix}
                    formatLocale={stat.value >= 1000}
                    durationMs={1800}
                    active={usePinnedDesktop ? activeStep >= idx : undefined}
                  />
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#E8DCCB]">{stat.label}</p>
              </div>
            ))}
          </div>

          {usePinnedDesktop ? (
            /* Desktop Pinned 4-Step Story + 5-Node Canvas */
            <div className="grid grid-cols-12 items-start gap-8">
              <div className="col-span-7">
                {/* Step indicator pills */}
                <div className="mb-5 flex flex-wrap gap-2" role="tablist" aria-label="Research story steps">
                  {stepLabels.map((lbl, idx) => (
                    <button
                      key={lbl}
                      type="button"
                      role="tab"
                      aria-selected={activeStep === idx}
                      onClick={() => setActiveStep(idx)}
                      className={`min-h-[44px] rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                        activeStep === idx
                          ? 'bg-[#C9A24A] text-[#3A0F19]'
                          : 'border border-[#C9A24A]/35 bg-[#3A0F19]/60 text-[#E8DCCB] hover:border-[#C9A24A]'
                      }`}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>

                {/* Crossfading step card with depth shift */}
                <div className="relative min-h-[290px]">
                  {activeStep === 0 && (
                    <motion.article
                      key="step-0"
                      initial={{ opacity: 0, y: 14, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.35, ease: 'easeOut' }}
                      className="rounded-xl border border-[#C9A24A]/45 bg-[#3A0F19]/85 p-7"
                    >
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C9A24A]">
                        01 · Core Question &amp; Thesis
                      </p>
                      <h3 className="mt-2 font-display text-2xl font-semibold text-[#FBF7F0]">
                        {featuredICCreate.coreQuestion}
                      </h3>
                      <p className="mt-3 text-base leading-[1.7] text-[#E8DCCB]">
                        {featuredICCreate.answer}
                      </p>
                    </motion.article>
                  )}

                  {activeStep === 1 && (
                    <motion.article
                      key="step-1"
                      initial={{ opacity: 0, y: 14, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.35, ease: 'easeOut' }}
                      className="rounded-xl border border-[#C9A24A]/45 bg-[#3A0F19]/85 p-7"
                    >
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C9A24A]">
                        02 · Empirical Method
                      </p>
                      <p className="mt-3 text-base leading-[1.7] text-[#E8DCCB]">
                        {featuredICCreate.method}
                      </p>
                    </motion.article>
                  )}

                  {activeStep === 2 && (
                    <motion.article
                      key="step-2"
                      initial={{ opacity: 0, y: 14, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.35, ease: 'easeOut' }}
                      className="rounded-xl border border-[#C9A24A]/45 bg-[#3A0F19]/85 p-7"
                    >
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C9A24A]">
                        03 · Key Findings
                      </p>
                      <ul className="mt-3 space-y-3">
                        {featuredICCreate.keyFindings.map((finding) => (
                          <li key={finding} className="flex items-start gap-3 text-base leading-[1.7] text-[#E8DCCB]">
                            <span className="diamond-bullet mt-2.5" aria-hidden="true" />
                            <span>{finding}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.article>
                  )}

                  {activeStep === 3 && (
                    <motion.article
                      key="step-3"
                      initial={{ opacity: 0, y: 14, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.35, ease: 'easeOut' }}
                      className="rounded-xl border border-[#C9A24A]/45 bg-[#3A0F19]/85 p-7"
                    >
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C9A24A]">
                        04 · Practical Implications
                      </p>
                      <ul className="mt-3 grid grid-cols-2 gap-3">
                        {featuredICCreate.implications.map((imp) => (
                          <li
                            key={imp}
                            className="flex items-start gap-2.5 rounded-lg border border-[#C9A24A]/25 bg-[#5E1A2A]/50 p-3.5 text-sm leading-relaxed text-[#E8DCCB]"
                          >
                            <span className="diamond-bullet mt-1.5" aria-hidden="true" />
                            <span>{imp}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.article>
                  )}
                </div>
              </div>

              <div className="col-span-5">
                <Suspense
                  fallback={
                    <div className="h-72 rounded-xl border border-[#C9A24A]/35 bg-[#3A0F19]/85 p-6 text-sm text-[#E8DCCB]">
                      Loading conversion pathway diagram…
                    </div>
                  }
                >
                  <NodeNetworkCanvas activeStep={activeStep} />
                </Suspense>
              </div>
            </div>
          ) : (
            /* Mobile (<768px) or Reduced Motion: Clean stacked reveals with zero pinning */
            <div className="grid grid-cols-1 gap-8">
              <div className="space-y-6">
                <RevealBlock delayMs={0}>
                  <article className="rounded-xl border border-[#C9A24A]/35 bg-[#3A0F19]/75 p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C9A24A]">
                      01 · Core Question &amp; Thesis
                    </p>
                    <h3 className="mt-2 font-display text-xl font-semibold text-[#FBF7F0]">
                      {featuredICCreate.coreQuestion}
                    </h3>
                    <p className="mt-3 text-base leading-[1.7] text-[#E8DCCB]">
                      {featuredICCreate.answer}
                    </p>
                  </article>
                </RevealBlock>

                <RevealBlock delayMs={60}>
                  <article className="rounded-xl border border-[#C9A24A]/35 bg-[#3A0F19]/75 p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C9A24A]">
                      02 · Empirical Method
                    </p>
                    <p className="mt-2.5 text-base leading-[1.7] text-[#E8DCCB]">
                      {featuredICCreate.method}
                    </p>
                  </article>
                </RevealBlock>

                <RevealBlock delayMs={120}>
                  <article className="rounded-xl border border-[#C9A24A]/35 bg-[#3A0F19]/75 p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C9A24A]">
                      03 · Key Findings
                    </p>
                    <ul className="mt-3 space-y-3">
                      {featuredICCreate.keyFindings.map((finding) => (
                        <li key={finding} className="flex items-start gap-3 text-base leading-[1.7] text-[#E8DCCB]">
                          <span className="diamond-bullet mt-2" aria-hidden="true" />
                          <span>{finding}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </RevealBlock>

                <RevealBlock delayMs={180}>
                  <article className="rounded-xl border border-[#C9A24A]/35 bg-[#3A0F19]/75 p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C9A24A]">
                      04 · Practical Implications
                    </p>
                    <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {featuredICCreate.implications.map((imp) => (
                        <li
                          key={imp}
                          className="flex items-start gap-2.5 rounded-lg border border-[#C9A24A]/25 bg-[#5E1A2A]/50 p-3 text-sm text-[#E8DCCB]"
                        >
                          <span className="diamond-bullet mt-1.5" aria-hidden="true" />
                          <span>{imp}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </RevealBlock>
              </div>

              <Suspense
                fallback={
                  <div className="h-64 rounded-xl border border-[#C9A24A]/35 bg-[#3A0F19]/85 p-6 text-sm text-[#E8DCCB]">
                    Loading conversion pathway diagram…
                  </div>
                }
              >
                <NodeNetworkCanvas activeStep={3} />
              </Suspense>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
