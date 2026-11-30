import { motion } from 'framer-motion';
import { Award, BookOpen, Compass, HeartHandshake, Sparkles } from 'lucide-react';
import { profile } from '../../data/profile';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { MagneticPill } from '../ui/MagneticPill';
import { ParallaxDotGrid } from '../ui/ParallaxDotGrid';
import { RevealBlock } from '../ui/RevealBlock';
import { SectionHeader } from '../ui/SectionHeader';

const attributeIcons = [BookOpen, Compass, Award, Sparkles, HeartHandshake];

export function SpecializationsSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="specializations"
      className="relative overflow-hidden bg-[#5E1A2A] py-20 text-[#FBF7F0] md:py-24"
    >
      <ParallaxDotGrid />
      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeader
          eyebrow="FIELDS OF SPECIALIZATION"
          title="Domains of Inquiry & Practice"
          theme="dark"
        />

        {/* #5 Specialization pills "Connections": scales in with spring + draws thin gold line to previous pill */}
        <div className="flex flex-wrap items-center gap-y-3.5">
          {profile.specializations.map((spec, idx) => (
            <div key={spec} className="flex items-center">
              {idx > 0 && (
                <motion.div
                  aria-hidden="true"
                  initial={reducedMotion ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.4,
                    delay: reducedMotion ? 0 : idx * 0.1,
                    ease: 'easeOut',
                  }}
                  className="mx-1.5 hidden h-[1px] w-6 origin-left bg-[#C9A24A]/70 sm:block"
                />
              )}
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, scale: 0.84 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  type: 'spring',
                  stiffness: 280,
                  damping: 16,
                  delay: reducedMotion ? 0 : idx * 0.08,
                }}
                className="mr-3 sm:mr-0"
              >
                <MagneticPill>
                  <span className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-[#C9A24A]/60 bg-[#3A0F19]/85 px-5 py-2.5 text-sm font-medium text-[#FBF7F0] shadow-sm transition-colors hover:border-[#E6C67A]">
                    <span className="diamond-bullet" aria-hidden="true" />
                    <span>{spec}</span>
                  </span>
                </MagneticPill>
              </motion.div>
            </div>
          ))}
        </div>

        {/* Core Attributes */}
        <div className="mt-16">
          <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C9A24A]">
            Core Academic Attributes
          </h3>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {profile.coreAttributes.map((attr, idx) => {
              const Icon = attributeIcons[idx % attributeIcons.length];
              return (
                <RevealBlock key={attr} delayMs={idx * 80} className="h-full" blur>
                  <div className="flex h-full items-start gap-3.5 rounded-lg border border-[#C9A24A]/30 bg-[#3A0F19]/65 p-5">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#C9A24A]/45 bg-[#5E1A2A] text-[#E6C67A]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <p className="text-sm leading-[1.7] text-[#E8DCCB]">{attr}</p>
                  </div>
                </RevealBlock>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
