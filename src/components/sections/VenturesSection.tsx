import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { ventures } from '../../data/ventures';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { ParallaxDotGrid } from '../ui/ParallaxDotGrid';
import { RevealBlock } from '../ui/RevealBlock';
import { SectionHeader } from '../ui/SectionHeader';

export function VenturesSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="ventures"
      className="relative overflow-hidden bg-[#3A0F19] py-20 text-[#FBF7F0] md:py-24"
    >
      <ParallaxDotGrid />

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeader
          eyebrow="BEYOND THE CAMPUS"
          title="Founder &amp; Visionary Ventures"
          subtitle="Ventures built to extend education and everyday access."
          theme="dark"
        />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {ventures.map((venture, idx) => (
            <RevealBlock key={venture.short} delayMs={idx * 150} className="h-full">
              <article className="group flex h-full flex-col justify-between rounded-2xl border border-[#C9A24A]/35 bg-[#5E1A2A]/75 p-6 transition-all duration-300 sm:p-8 md:hover:-translate-y-1.5 md:hover:border-[#C9A24A]">
                <div>
                  {/* Cream panel for logo readability + keyboard-focusable card link */}
                  <a
                    href={venture.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${venture.name} — ${venture.cta}`}
                    className="mb-6 flex h-36 items-center justify-center overflow-hidden rounded-xl bg-[#FBF7F0] p-6 shadow-sm"
                  >
                    <img
                      src={venture.logo}
                      alt={`${venture.name} logo`}
                      loading="lazy"
                      className="max-h-24 w-auto object-contain transition-transform duration-300 md:group-hover:scale-[1.03]"
                    />
                  </a>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C9A24A]">
                      {venture.role}
                    </p>
                    <span className="rounded-full border border-[#C9A24A]/45 bg-[#3A0F19] px-3 py-0.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#E8DCCB]">
                      {venture.category}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-2xl font-semibold leading-[1.3] text-[#FBF7F0] sm:text-[1.65rem]">
                    {venture.name}
                  </h3>

                  <p className="mt-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#E6C67A]">
                    {venture.tagline}
                  </p>

                  <p className="mt-4 text-sm leading-[1.7] text-[#E8DCCB] sm:text-base">
                    {venture.description}
                  </p>

                  {/* Highlight pills pop in after the description */}
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${venture.name} highlights`}>
                    {venture.highlights.map((item, hIdx) => (
                      <motion.li
                        key={item}
                        initial={reducedMotion ? false : { opacity: 0, scale: 0.85 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, amount: 0.12 }}
                        transition={{
                          type: 'spring',
                          stiffness: 260,
                          damping: 18,
                          delay: reducedMotion ? 0 : 0.25 + hIdx * 0.05,
                        }}
                        className="rounded-full border border-[#C9A24A]/40 bg-[#3A0F19]/85 px-3 py-1 text-xs font-medium text-[#FBF7F0]"
                      >
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Full-width external link CTA */}
                <div className="mt-7 pt-2">
                  <a
                    href={venture.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#C9A24A] px-5 py-3 text-sm font-semibold text-[#3A0F19] shadow-md transition-colors hover:bg-[#E6C67A]"
                  >
                    <span>{venture.cta}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}
