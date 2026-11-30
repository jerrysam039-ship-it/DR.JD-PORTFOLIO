import { Globe2 } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { internationalEngagements } from '../../data/presentations';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { RevealBlock } from '../ui/RevealBlock';
import { SectionHeader } from '../ui/SectionHeader';
import { TiltCard } from '../ui/TiltCard';

export function InternationalSection() {
  const bgRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return;
    const el = bgRef.current;
    if (!el) return;

    let rafId = 0;
    const onScroll = () => {
      if (window.innerWidth < 768) {
        el.style.transform = '';
        return;
      }
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const rect = el.parentElement?.getBoundingClientRect();
        if (!rect) return;
        const offset = rect.top * 0.15;
        el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, [reducedMotion]);

  return (
    <section
      id="international"
      className="relative overflow-hidden bg-[#3A0F19] py-20 text-[#FBF7F0] md:py-24"
    >
      {/* 0.15x Parallax dot-grid background on desktop */}
      <div
        ref={bgRef}
        aria-hidden="true"
        className="bg-dot-grid-maroon pointer-events-none absolute -inset-y-24 inset-x-0"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeader
          eyebrow="GLOBAL FOOTPRINT"
          title="International Academic Engagements"
          subtitle="Academic representation, resource person invitations, and institutional exposure across Asia, South Asia, South America, and Europe."
          theme="dark"
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {internationalEngagements.map((item, idx) => (
            <RevealBlock key={`${item.country}-${item.title}`} delayMs={idx * 120} className="h-full">
              <TiltCard className="group h-full rounded-xl border border-[#C9A24A]/35 bg-[#5E1A2A]/75 p-6 transition-colors duration-300 hover:border-[#C9A24A]/70 sm:p-7">
                <article className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 rounded-full border border-[#C9A24A]/50 bg-[#3A0F19] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#E6C67A] transition-transform duration-300 group-hover:translate-x-1">
                        <Globe2 className="h-3.5 w-3.5 text-[#C9A24A]" aria-hidden="true" />
                        <span>
                          {item.country} · {item.region}
                        </span>
                      </span>
                      <span className="text-xs font-medium text-[#E6C67A]/90">{item.date}</span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-semibold text-[#FBF7F0]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#FBF7F0]/85">
                      {item.description}
                    </p>
                  </div>
                </article>
              </TiltCard>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}
