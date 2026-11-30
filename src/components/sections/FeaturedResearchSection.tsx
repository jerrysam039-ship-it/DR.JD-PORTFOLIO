import { lazy, Suspense } from 'react';
import { featuredICCreate } from '../../data/research';
import { AnimatedCounter } from '../ui/AnimatedCounter';
import { RevealBlock } from '../ui/RevealBlock';
import { SectionHeader } from '../ui/SectionHeader';

const NodeNetworkCanvas = lazy(() => import('../ui/NodeNetworkCanvas'));

export function FeaturedResearchSection() {
  return (
    <section
      id="featured-research"
      className="bg-[#5E1A2A] py-20 text-[#FBF7F0] md:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeader
          eyebrow={featuredICCreate.eyebrow}
          title={featuredICCreate.sessionTitle}
          subtitle={`${featuredICCreate.eventMeta} · Theme: "${featuredICCreate.eventTheme}"`}
          theme="dark"
        />

        {/* Animated Key Statistics */}
        <div className="mb-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featuredICCreate.statistics.map((stat, idx) => (
            <RevealBlock key={stat.label} delayMs={idx * 80} className="h-full">
              <div className="h-full rounded-xl border border-[#C9A24A]/40 bg-[#3A0F19]/80 p-5">
                <div className="font-display text-3xl font-bold text-[#E6C67A] sm:text-4xl">
                  <AnimatedCounter
                    value={stat.value}
                    decimals={stat.decimals}
                    prefix={stat.prefix}
                    formatLocale={stat.value >= 1000}
                  />
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#FBF7F0]/85">{stat.label}</p>
              </div>
            </RevealBlock>
          ))}
        </div>

        {/* Stacked 4-step layout + Network Diagram */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <RevealBlock delayMs={0}>
              <article className="rounded-xl border border-[#C9A24A]/35 bg-[#3A0F19]/75 p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E6C67A]">
                  01 · Core Question &amp; Thesis
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-[#FBF7F0]">
                  {featuredICCreate.coreQuestion}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#FBF7F0]/90 sm:text-base">
                  {featuredICCreate.answer}
                </p>
              </article>
            </RevealBlock>

            <RevealBlock delayMs={80}>
              <article className="rounded-xl border border-[#C9A24A]/35 bg-[#3A0F19]/75 p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E6C67A]">
                  02 · Empirical Method
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#FBF7F0]/90 sm:text-base">
                  {featuredICCreate.method}
                </p>
              </article>
            </RevealBlock>

            <RevealBlock delayMs={160}>
              <article className="rounded-xl border border-[#C9A24A]/35 bg-[#3A0F19]/75 p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E6C67A]">
                  03 · Key Findings
                </p>
                <ul className="mt-3 space-y-3">
                  {featuredICCreate.keyFindings.map((finding) => (
                    <li key={finding} className="flex items-start gap-3 text-sm leading-relaxed text-[#FBF7F0]/90">
                      <span className="diamond-bullet mt-2" aria-hidden="true" />
                      <span>{finding}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </RevealBlock>

            <RevealBlock delayMs={240}>
              <article className="rounded-xl border border-[#C9A24A]/35 bg-[#3A0F19]/75 p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E6C67A]">
                  04 · Practical Implications
                </p>
                <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {featuredICCreate.implications.map((imp) => (
                    <li
                      key={imp}
                      className="flex items-start gap-2.5 rounded-lg border border-[#C9A24A]/25 bg-[#5E1A2A]/50 p-3 text-sm text-[#FBF7F0]/90"
                    >
                      <span className="diamond-bullet mt-1.5" aria-hidden="true" />
                      <span>{imp}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </RevealBlock>
          </div>

          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <Suspense
                fallback={
                  <div className="h-72 rounded-xl border border-[#C9A24A]/35 bg-[#3A0F19]/85 p-6 text-sm text-[#FBF7F0]/70">
                    Loading conversion pathway diagram…
                  </div>
                }
              >
                <NodeNetworkCanvas />
              </Suspense>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
