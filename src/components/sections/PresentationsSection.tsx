import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, Mic } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { chiefGuestAndResourcePerson, conferences } from '../../data/presentations';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { ParallaxDotGrid } from '../ui/ParallaxDotGrid';
import { SectionHeader } from '../ui/SectionHeader';
import { TiltCard } from '../ui/TiltCard';

gsap.registerPlugin(ScrollTrigger);

export function PresentationsSection() {
  const reducedMotion = useReducedMotion();
  const timelineRef = useRef<HTMLOListElement>(null);
  const [spotlightIdx, setSpotlightIdx] = useState(0);
  const marqueeItems = [...chiefGuestAndResourcePerson, ...chiefGuestAndResourcePerson];

  useEffect(() => {
    const tl = timelineRef.current;
    if (!tl || reducedMotion) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: tl,
        start: 'top 65%',
        end: 'bottom 45%',
        scrub: true,
        onUpdate: (self) => {
          const idx = Math.min(
            conferences.length - 1,
            Math.floor(self.progress * conferences.length)
          );
          setSpotlightIdx(idx);
        },
      });
    }, timelineRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="presentations"
      className="relative overflow-hidden bg-[#3A0F19] py-20 text-[#FBF7F0] md:py-24"
    >
      <ParallaxDotGrid />
      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeader
          eyebrow="CONFERENCES & INVITED TALKS"
          title="Paper Presentations &amp; Chief Guest Appearances"
          theme="dark"
        />

        {/* #11 Presentations "The Stage": spotlight moves down as you scroll; year badge scales in first, then title slides */}
        <div className="mb-16">
          <h3 className="font-display text-[clamp(1.25rem,2vw,1.6rem)] font-semibold text-[#C9A24A]">
            Paper Presentations &amp; Conferences
          </h3>
          <ol ref={timelineRef} className="mt-6 space-y-4 border-l border-[#C9A24A]/40 pl-6">
            {conferences.map((conf, idx) => {
              const isSpotlight = !reducedMotion && spotlightIdx === idx;
              return (
                <li
                  key={`${conf.date}-${conf.title}`}
                  className={`relative rounded-lg px-3 py-2 transition-colors duration-300 ${
                    isSpotlight ? 'bg-[#5E1A2A]/75' : 'bg-transparent'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="diamond-bullet absolute -left-[29px] top-3.5"
                  />
                  <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:gap-4">
                    <motion.span
                      initial={reducedMotion ? false : { scale: 0.75, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, amount: 0.12 }}
                      transition={{
                        type: 'spring',
                        stiffness: 280,
                        damping: 18,
                        delay: reducedMotion ? 0 : Math.min(idx * 0.06, 0.35),
                      }}
                      className="inline-block shrink-0 text-xs font-semibold uppercase tracking-[0.16em] text-[#C9A24A]"
                    >
                      {conf.date}
                    </motion.span>
                    <motion.div
                      initial={reducedMotion ? false : { opacity: 0, x: 18 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.12 }}
                      transition={{
                        duration: 0.45,
                        delay: reducedMotion ? 0 : Math.min(idx * 0.06 + 0.08, 0.45),
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <p className="text-sm font-medium leading-relaxed text-[#FBF7F0] sm:text-base">
                        {conf.title}
                      </p>
                      <p className="text-xs text-[#E8DCCB] sm:text-sm">{conf.venue}</p>
                    </motion.div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* #12 Chief Guest "The Platform": marquee with soft gold edge glows + cards rise and level out */}
        <div>
          <h3 className="font-display text-[clamp(1.25rem,2vw,1.6rem)] font-semibold text-[#C9A24A]">
            Chief Guest &amp; Resource Person
          </h3>

          <div
            aria-label="Chief Guest and Resource Person event highlights"
            className="marquee-wrapper relative mt-6 overflow-hidden rounded-lg border border-[#C9A24A]/35 bg-[#5E1A2A]/70 py-3"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#5E1A2A] via-[#5E1A2A]/70 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#5E1A2A] via-[#5E1A2A]/70 to-transparent"
            />
            <div className="animate-marquee gap-6 px-4">
              {marqueeItems.map((ev, idx) => (
                <div
                  key={`${ev.date}-${idx}`}
                  className="flex shrink-0 items-center gap-3 text-xs font-medium text-[#FBF7F0]"
                >
                  <span className="diamond-bullet" aria-hidden="true" />
                  <span className="text-[#C9A24A]">{ev.date}</span>
                  <span>{ev.title}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {chiefGuestAndResourcePerson.map((ev, idx) => (
              <motion.div
                key={`${ev.date}-${ev.title}`}
                initial={
                  reducedMotion
                    ? false
                    : { opacity: 0, y: 24, rotateX: 8 }
                }
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  type: 'spring',
                  stiffness: 210,
                  damping: 22,
                  delay: reducedMotion ? 0 : idx * 0.07,
                }}
                style={{ transformPerspective: 900 }}
                className="h-full"
              >
                <TiltCard className="group h-full rounded-xl border border-[#C9A24A]/35 bg-[#5E1A2A]/75 p-5">
                  <article className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A24A]/50 bg-[#3A0F19] px-3 py-0.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#C9A24A]">
                          <Mic className="h-3 w-3" aria-hidden="true" />
                          <span>{ev.role}</span>
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-[#E8DCCB]">
                          <Calendar className="h-3 w-3 text-[#C9A24A]" aria-hidden="true" />
                          {ev.date}
                        </span>
                      </div>
                      <h4 className="mt-3.5 font-display text-xl font-semibold leading-snug text-[#FBF7F0]">
                        {ev.title}
                      </h4>
                    </div>
                    <p className="mt-3 text-xs text-[#E8DCCB] sm:text-sm">{ev.venue}</p>
                  </article>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
