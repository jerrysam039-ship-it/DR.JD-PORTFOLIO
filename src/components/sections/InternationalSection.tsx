import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Globe2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { internationalEngagements } from '../../data/presentations';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { ParallaxDotGrid } from '../ui/ParallaxDotGrid';
import { SectionHeader } from '../ui/SectionHeader';
import { TiltCard } from '../ui/TiltCard';

gsap.registerPlugin(ScrollTrigger);

export function InternationalSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const reducedMotion = useReducedMotion();
  const [litCount, setLitCount] = useState(reducedMotion ? 4 : 0);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') {
      setLitCount(4);
      return;
    }

    const sectionEl = sectionRef.current;
    const pathEl = pathRef.current;
    if (!sectionEl) return;

    const safety = window.setTimeout(() => setLitCount(4), 3000);

    // ScrollTrigger path draw across the 4 locations
    const ctx = gsap.context(() => {
      if (pathEl) {
        const length = pathEl.getTotalLength();
        gsap.set(pathEl, { strokeDasharray: length, strokeDashoffset: length });

        ScrollTrigger.create({
          trigger: sectionEl,
          start: 'top 72%',
          end: 'bottom 65%',
          scrub: true,
          onUpdate: (self) => {
            const p = self.progress;
            gsap.set(pathEl, { strokeDashoffset: length * (1 - p) });
            const nextLit = Math.min(4, Math.ceil(p * 4));
            setLitCount((prev) => Math.max(prev, nextLit));
          },
        });
      }
    }, sectionRef);

    // Fallback observer on mobile/fast scroll so cards always light up
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setLitCount(4);
          window.clearTimeout(safety);
        }
      },
      { threshold: 0.12 }
    );
    obs.observe(sectionEl);

    return () => {
      window.clearTimeout(safety);
      ctx.revert();
      obs.disconnect();
    };
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="international"
      className="relative overflow-hidden bg-[#3A0F19] py-20 text-[#FBF7F0] md:py-24"
    >
      <ParallaxDotGrid />

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeader
          eyebrow="GLOBAL FOOTPRINT"
          title="International Academic Engagements"
          subtitle="Academic representation, resource person invitations, and institutional exposure across Asia, South Asia, South America, and Europe."
          theme="dark"
        />

        {/* #8 Dotted connecting SVG path across the 4 locations */}
        <div className="relative">
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 120"
            className="pointer-events-none mb-6 hidden h-12 w-full md:block"
            preserveAspectRatio="none"
          >
            <path
              d="M 80 60 Q 300 15, 500 60 T 920 60"
              fill="none"
              stroke="#C9A24A"
              strokeOpacity="0.2"
              strokeWidth="2"
              strokeDasharray="6 8"
            />
            <path
              ref={pathRef}
              d="M 80 60 Q 300 15, 500 60 T 920 60"
              fill="none"
              stroke="#C9A24A"
              strokeWidth="2.2"
              strokeDasharray="6 8"
            />
            {[80, 360, 640, 920].map((cx, i) => (
              <circle
                key={cx}
                cx={cx}
                cy={i % 2 === 0 ? 60 : i === 1 ? 42 : 76}
                r="6"
                fill={litCount > i ? '#C9A24A' : '#3A0F19'}
                stroke="#C9A24A"
                strokeWidth="2"
              />
            ))}
          </svg>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {internationalEngagements.map((item, idx) => {
              const isLit = reducedMotion || litCount > idx;
              return (
                <div
                  key={`${item.country}-${item.title}`}
                  style={{
                    opacity: isLit ? 1 : 0.25,
                    transform: isLit ? 'translate3d(0,0,0)' : 'translate3d(0, 24px, 0)',
                    transition: `opacity 0.55s ease ${idx * 100}ms, transform 0.55s ease ${idx * 100}ms`,
                  }}
                  className="h-full"
                >
                  <TiltCard
                    className={`group h-full rounded-xl border bg-[#5E1A2A]/75 p-6 transition-colors duration-300 sm:p-7 ${
                      isLit ? 'border-[#C9A24A]/65' : 'border-[#C9A24A]/25'
                    }`}
                  >
                    <article className="flex h-full flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            style={{
                              transform: isLit ? 'translateX(0)' : 'translateX(-12px)',
                              transition: `transform 0.5s ease ${idx * 120}ms`,
                            }}
                            className="inline-flex items-center gap-2 rounded-full border border-[#C9A24A]/50 bg-[#3A0F19] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#C9A24A]"
                          >
                            <Globe2 className="h-3.5 w-3.5 text-[#C9A24A]" aria-hidden="true" />
                            <span>
                              {item.country} · {item.region}
                            </span>
                          </span>
                          <span className="text-xs font-medium text-[#E8DCCB]">{item.date}</span>
                        </div>

                        <h3 className="mt-4 font-display text-[clamp(1.125rem,1.8vw,1.375rem)] font-semibold leading-[1.3] text-[#FBF7F0]">
                          {item.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-[1.7] text-[#E8DCCB]">
                          {item.description}
                        </p>
                      </div>
                    </article>
                  </TiltCard>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
