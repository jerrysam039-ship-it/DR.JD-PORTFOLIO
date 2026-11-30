import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { careerTimeline, qualifications } from '../../data/experience';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { RevealBlock } from '../ui/RevealBlock';
import { SectionHeader } from '../ui/SectionHeader';

gsap.registerPlugin(ScrollTrigger);

export function CareerQualificationsSection() {
  const spineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const spine = spineRef.current;
    if (!spine || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        spine,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: spine,
            start: 'top 80%',
            end: 'bottom 60%',
            scrub: true,
          },
        }
      );
    });

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section id="career" className="bg-[#FBF7F0] py-20 text-[#1F1A1B] md:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeader
          eyebrow="CAREER & CREDENTIALS"
          title="Career Timeline & Academic Qualifications"
          theme="light"
        />

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          {/* Career Timeline */}
          <div className="lg:col-span-6">
            <h3 className="font-display text-2xl font-semibold text-[#5E1A2A]">
              Career Timeline
            </h3>
            <div className="relative mt-6 pl-8">
              <div
                aria-hidden="true"
                className="absolute bottom-2 left-[11px] top-2 w-[1.5px] bg-[#C9A24A]/25"
              />
              <div
                ref={spineRef}
                aria-hidden="true"
                className="absolute bottom-2 left-[11px] top-2 w-[2px] origin-top bg-[#C9A24A]"
                style={reducedMotion ? undefined : { transform: 'scaleY(0)' }}
              />

              <ol className="space-y-8">
                {careerTimeline.map((item, idx) => (
                  <li key={`${item.period}-${item.role}`} className="relative">
                    {/* Node with spring overshoot + breathing glow on current position */}
                    <motion.span
                      aria-hidden="true"
                      initial={reducedMotion ? false : { scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        type: 'spring',
                        stiffness: 260,
                        damping: 14,
                        delay: reducedMotion ? 0 : idx * 0.08,
                      }}
                      className={`absolute -left-[27px] top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[#C9A24A] ${
                        item.current ? 'bg-[#5E1A2A]' : 'bg-[#FBF7F0]'
                      }`}
                    >
                      {item.current && !reducedMotion && (
                        <span className="animate-node-breathe absolute inset-0 rounded-full bg-[#C9A24A]" />
                      )}
                    </motion.span>

                    <RevealBlock delayMs={idx * 80}>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A5812]">
                        {item.period}
                      </p>
                      <h4 className="mt-1 font-display text-xl font-semibold text-[#5E1A2A]">
                        {item.role}
                      </h4>
                      <p className="mt-0.5 text-sm leading-relaxed text-[#52484A]">
                        {item.institution}
                      </p>
                    </RevealBlock>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Academic Qualifications Table */}
          <div className="lg:col-span-6">
            <h3 className="font-display text-2xl font-semibold text-[#5E1A2A]">
              Academic Qualifications
            </h3>
            <RevealBlock delayMs={100}>
              <div className="mt-6 overflow-hidden rounded-xl border border-[#C9A24A]/40 bg-white/80 shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-[#C9A24A]/35 bg-[#5E1A2A] text-xs uppercase tracking-[0.14em] text-[#E6C67A]">
                        <th scope="col" className="px-4 py-3.5 font-semibold">
                          Degree
                        </th>
                        <th scope="col" className="px-4 py-3.5 font-semibold">
                          University / College
                        </th>
                        <th scope="col" className="px-4 py-3.5 text-right font-semibold">
                          Year
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#C9A24A]/20">
                      {qualifications.map((q, idx) => (
                        <motion.tr
                          key={`${q.degree}-${q.year}`}
                          initial={reducedMotion ? false : { opacity: 0, x: 24 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, amount: 0.12 }}
                          transition={{
                            duration: 0.45,
                            delay: reducedMotion ? 0 : idx * 0.08,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="hover:bg-[#F3ECE0]/50"
                        >
                          <td className="px-4 py-3.5 font-semibold text-[#5E1A2A]">
                            {q.degree}, {q.field}
                          </td>
                          <td className="px-4 py-3.5 text-[#1F1A1B]">{q.institution}</td>
                          <td className="px-4 py-3.5 text-right font-medium text-[#7A5812]">
                            {q.year}
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </RevealBlock>
          </div>
        </div>
      </div>
    </section>
  );
}
