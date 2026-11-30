import { motion } from 'framer-motion';
import { Calendar, Mic } from 'lucide-react';
import { chiefGuestAndResourcePerson, conferences } from '../../data/presentations';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { RevealBlock } from '../ui/RevealBlock';
import { SectionHeader } from '../ui/SectionHeader';
import { TiltCard } from '../ui/TiltCard';

export function PresentationsSection() {
  const reducedMotion = useReducedMotion();
  const marqueeItems = [...chiefGuestAndResourcePerson, ...chiefGuestAndResourcePerson];

  return (
    <section
      id="presentations"
      className="bg-dot-grid-maroon bg-[#3A0F19] py-20 text-[#FBF7F0] md:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeader
          eyebrow="CONFERENCES & INVITED TALKS"
          title="Paper Presentations &amp; Chief Guest Appearances"
          theme="dark"
        />

        {/* Conferences Timeline List */}
        <div className="mb-16">
          <h3 className="font-display text-2xl font-semibold text-[#E6C67A]">
            Paper Presentations &amp; Conferences
          </h3>
          <ol className="mt-6 space-y-4 border-l border-[#C9A24A]/40 pl-6">
            {conferences.map((conf, idx) => (
              <li key={`${conf.date}-${conf.title}`} className="relative">
                <span
                  aria-hidden="true"
                  className="diamond-bullet absolute -left-[29px] top-2"
                />
                <motion.div
                  initial={
                    reducedMotion
                      ? false
                      : { opacity: 0, x: idx % 2 === 0 ? -20 : 20 }
                  }
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.45,
                    delay: reducedMotion ? 0 : Math.min(idx * 0.1, 0.5),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
                    <span className="shrink-0 text-xs font-semibold uppercase tracking-[0.16em] text-[#E6C67A]">
                      {conf.date}
                    </span>
                    <div>
                      <p className="text-sm font-medium leading-relaxed text-[#FBF7F0] sm:text-base">
                        {conf.title}
                      </p>
                      <p className="text-xs text-[#FBF7F0]/75 sm:text-sm">{conf.venue}</p>
                    </div>
                  </div>
                </motion.div>
              </li>
            ))}
          </ol>
        </div>

        {/* Chief Guest & Resource Person */}
        <div>
          <h3 className="font-display text-2xl font-semibold text-[#E6C67A]">
            Chief Guest &amp; Resource Person
          </h3>

          {/* Marquee Strip with edge gradient fades */}
          <div
            aria-label="Chief Guest and Resource Person event highlights"
            className="marquee-wrapper relative mt-6 overflow-hidden rounded-lg border border-[#C9A24A]/35 bg-[#5E1A2A]/70 py-3"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#5E1A2A] to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#5E1A2A] to-transparent"
            />
            <div className="animate-marquee gap-6 px-4">
              {marqueeItems.map((ev, idx) => (
                <div
                  key={`${ev.date}-${idx}`}
                  className="flex shrink-0 items-center gap-3 text-xs font-medium text-[#FBF7F0]"
                >
                  <span className="diamond-bullet" aria-hidden="true" />
                  <span className="text-[#E6C67A]">{ev.date}</span>
                  <span>{ev.title}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Cards Grid with TiltCard */}
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {chiefGuestAndResourcePerson.map((ev, idx) => (
              <RevealBlock key={`${ev.date}-${ev.title}`} delayMs={idx * 70} className="h-full">
                <TiltCard className="group h-full rounded-xl border border-[#C9A24A]/35 bg-[#5E1A2A]/75 p-5">
                  <article className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A24A]/50 bg-[#3A0F19] px-3 py-0.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#E6C67A]">
                          <Mic className="h-3 w-3" aria-hidden="true" />
                          <span>{ev.role}</span>
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-[#FBF7F0]/80">
                          <Calendar className="h-3 w-3 text-[#C9A24A]" aria-hidden="true" />
                          {ev.date}
                        </span>
                      </div>
                      <h4 className="mt-3.5 font-display text-xl font-semibold leading-snug text-[#FBF7F0]">
                        {ev.title}
                      </h4>
                    </div>
                    <p className="mt-3 text-xs text-[#FBF7F0]/80 sm:text-sm">{ev.venue}</p>
                  </article>
                </TiltCard>
              </RevealBlock>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
