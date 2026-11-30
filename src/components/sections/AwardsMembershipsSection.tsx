import { motion } from 'framer-motion';
import { Award, Languages, Shield } from 'lucide-react';
import { useRef, useState } from 'react';
import { memberships, recognitionCards } from '../../data/awards';
import { profile } from '../../data/profile';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { ParallaxDotGrid } from '../ui/ParallaxDotGrid';
import { SectionHeader } from '../ui/SectionHeader';
import { TiltCard } from '../ui/TiltCard';

export function AwardsMembershipsSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [isDragging, setIsDragging] = useState(false);
  const dragState = useRef({ startX: 0, scrollLeft: 0 });

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track) return;
    setIsDragging(true);
    dragState.current.startX = e.pageX - track.offsetLeft;
    dragState.current.scrollLeft = track.scrollLeft;
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !trackRef.current) return;
    e.preventDefault();
    const x = e.pageX - trackRef.current.offsetLeft;
    const walk = (x - dragState.current.startX) * 1.4;
    trackRef.current.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const stopDrag = () => setIsDragging(false);

  return (
    <section
      id="awards"
      className="relative overflow-hidden bg-[#5E1A2A] py-20 text-[#FBF7F0] md:py-24"
    >
      <ParallaxDotGrid />
      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeader
          eyebrow="RECOGNITION & AFFILIATIONS"
          title="Awards, Ambassadorships, Training &amp; Memberships"
          subtitle="Drag or scroll horizontally to explore awards, innovation ambassadorships, and specialized certifications."
          theme="dark"
        />

        {/* #14 Awards "Recognition": rise with 100ms stagger + single shine sweep + snap track + desktop tilt */}
        <div
          ref={trackRef}
          role="region"
          aria-label="Awards, Ambassadorships and Training"
          tabIndex={0}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={stopDrag}
          onPointerLeave={stopDrag}
          className={`flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 select-none ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          {recognitionCards.map((card, idx) => (
            <motion.div
              key={card.title}
              initial={reducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                type: 'spring',
                stiffness: 220,
                damping: 20,
                delay: reducedMotion ? 0 : idx * 0.1,
              }}
              className="shrink-0 snap-start"
            >
              <TiltCard className="group relative h-full w-[280px] overflow-hidden rounded-xl border border-[#C9A24A]/40 bg-[#3A0F19]/85 p-6 sm:w-[320px]">
                {!reducedMotion && (
                  <motion.div
                    aria-hidden="true"
                    initial={{ x: '-120%' }}
                    whileInView={{ x: '220%' }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{ duration: 0.85, delay: 0.2 + idx * 0.1, ease: 'easeInOut' }}
                    className="pointer-events-none absolute inset-y-0 left-0 w-16 -skew-x-12 bg-gradient-to-r from-transparent via-[#E6C67A]/18 to-transparent"
                  />
                )}
                <article>
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#C9A24A]">
                    <Award className="h-3.5 w-3.5 text-[#C9A24A]" aria-hidden="true" />
                    <span>{card.category}</span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-semibold leading-snug text-[#FBF7F0]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#E8DCCB]">{card.organization}</p>
                  {card.detail && (
                    <p className="mt-2 text-xs font-medium text-[#C9A24A]">{card.detail}</p>
                  )}
                </article>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* #15 Memberships and Languages "Belonging" */}
        <div className="mt-14 grid grid-cols-1 gap-8 border-t border-[#C9A24A]/30 pt-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h3 className="flex items-center gap-2 font-display text-[clamp(1.25rem,2vw,1.6rem)] font-semibold text-[#C9A24A]">
              <Shield className="h-5 w-5 text-[#C9A24A]" aria-hidden="true" />
              <span>Professional Memberships</span>
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {memberships.map((m, idx) => (
                <motion.li
                  key={m}
                  initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.45,
                    delay: reducedMotion ? 0 : idx * 0.08,
                    ease: 'easeOut',
                  }}
                  className="flex h-full items-start gap-2.5 rounded-lg border border-[#C9A24A]/25 bg-[#3A0F19]/60 p-3.5 text-sm text-[#E8DCCB]"
                >
                  <span className="diamond-bullet mt-1.5" aria-hidden="true" />
                  <span>{m}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="flex items-center gap-2 font-display text-[clamp(1.25rem,2vw,1.6rem)] font-semibold text-[#C9A24A]">
              <Languages className="h-5 w-5 text-[#C9A24A]" aria-hidden="true" />
              <span>Languages</span>
            </h3>
            <div className="mt-4 space-y-3">
              {profile.languages.map((lang, idx) => (
                <div
                  key={lang.name}
                  className="rounded-lg border border-[#C9A24A]/25 bg-[#3A0F19]/60 px-4 py-3 text-sm"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-[#FBF7F0]">{lang.name}</span>
                    <span className="rounded-full border border-[#C9A24A]/50 bg-[#5E1A2A] px-3 py-0.5 text-xs font-medium text-[#E6C67A]">
                      {lang.proficiency}
                    </span>
                  </div>
                  {/* Language proficiency bar fills to full */}
                  <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#5E1A2A]">
                    <motion.div
                      initial={reducedMotion ? false : { scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, amount: 0.12 }}
                      transition={{
                        duration: 0.9,
                        delay: reducedMotion ? 0 : 0.15 + idx * 0.15,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="h-full w-full origin-left bg-[#C9A24A]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
