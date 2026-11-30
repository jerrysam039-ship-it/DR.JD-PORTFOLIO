import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { careerTimeline, qualifications } from '../../data/experience';
import { useReducedMotion } from '../../hooks/useReducedMotion';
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
          {/* #6 Career Timeline "The Journey": spine scrubbed scaleY, nodes overshoot, text slides alternating left/right */}
          <div className="lg:col-span-6">
            <h3 className="font-display text-[clamp(1.25rem,2vw,1.6rem)] font-semibold leading-[1.3] text-[#3A0F19]">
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
                    <motion.span
                      aria-hidden="true"
                      initial={reducedMotion ? false : { scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, amount: 0.12 }}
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

                    <motion.div
                      initial={
                        reducedMotion
                          ? false
                          : { opacity: 0, x: idx % 2 === 0 ? -24 : 24 }
                      }
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.12 }}
                      transition={{
                        duration: 0.5,
                        delay: reducedMotion ? 0 : idx * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5E1A2A]">
                        {item.period}
                      </p>
                      <h4 className="mt-1 font-display text-xl font-semibold text-[#3A0F19]">
                        {item.role}
                      </h4>
                      <p className="mt-0.5 text-sm leading-relaxed text-[#52484A]">
                        {item.institution}
                      </p>
                    </motion.div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* #7 Qualifications "Foundations": rows stack bottom-up + degree letter-spacing tightens */}
          <div className="lg:col-span-6">
            <h3 className="font-display text-[clamp(1.25rem,2vw,1.6rem)] font-semibold leading-[1.3] text-[#3A0F19]">
              Academic Qualifications
            </h3>
            <div className="mt-6 overflow-hidden rounded-xl border border-[#C9A24A]/40 bg-white/85 shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#C9A24A]/35 bg-[#5E1A2A] text-xs uppercase tracking-[0.16em] text-[#C9A24A]">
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
                        initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.12 }}
                        transition={{
                          type: 'spring',
                          stiffness: 220,
                          damping: 22,
                          delay: reducedMotion ? 0 : idx * 0.08,
                        }}
                        className="hover:bg-[#F3ECE0]/50"
                      >
                        <td className="px-4 py-3.5 font-semibold text-[#5E1A2A]">
                          <motion.span
                            initial={reducedMotion ? false : { letterSpacing: '0.12em' }}
                            whileInView={{ letterSpacing: '0em' }}
                            viewport={{ once: true, amount: 0.12 }}
                            transition={{
                              duration: 0.6,
                              delay: reducedMotion ? 0 : idx * 0.08,
                            }}
                            className="inline-block"
                          >
                            {q.degree}, {q.field}
                          </motion.span>
                        </td>
                        <td className="px-4 py-3.5 text-[#1F1A1B]">{q.institution}</td>
                        <td className="px-4 py-3.5 text-right font-medium text-[#5E1A2A]">
                          {q.year}
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
