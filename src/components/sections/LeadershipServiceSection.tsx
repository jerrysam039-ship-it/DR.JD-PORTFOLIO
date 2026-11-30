import { motion } from 'framer-motion';
import {
  Award,
  BookOpen,
  Briefcase,
  Calendar,
  ClipboardCheck,
  Compass,
  FilePen,
  GraduationCap,
  HeartHandshake,
  Landmark,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  coursesHandled,
  externalExaminations,
  leadershipAndService,
  type LeadershipItem,
} from '../../data/experience';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { MagneticPill } from '../ui/MagneticPill';
import { RevealBlock } from '../ui/RevealBlock';
import { SectionHeader } from '../ui/SectionHeader';

const iconMap: Record<LeadershipItem['icon'], typeof Award> = {
  'graduation-cap': GraduationCap,
  users: Users,
  'book-open': BookOpen,
  calendar: Calendar,
  'clipboard-check': ClipboardCheck,
  'file-pen': FilePen,
  award: Award,
  'heart-handshake': HeartHandshake,
  compass: Compass,
  briefcase: Briefcase,
  landmark: Landmark,
  'shield-check': ShieldCheck,
};

export function LeadershipServiceSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="leadership" className="bg-[#FBF7F0] py-20 text-[#1F1A1B] md:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeader
          eyebrow="GOVERNANCE & PEDAGOGY"
          title="Academic Leadership, Examinations &amp; Courses Handled"
          theme="light"
        />

        {/* Leadership & Service 12-item grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {leadershipAndService.map((item, idx) => {
            const Icon = iconMap[item.icon];
            return (
              <RevealBlock key={item.title} delayMs={Math.min(idx * 60, 360)} className="h-full">
                <div className="flex h-full items-start gap-3.5 rounded-xl border border-[#C9A24A]/35 bg-white/85 p-5">
                  <motion.div
                    initial={reducedMotion ? false : { scale: 0.6, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{
                      type: 'spring',
                      stiffness: 260,
                      damping: 18,
                      delay: reducedMotion ? 0 : idx * 0.06,
                    }}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#5E1A2A] text-[#E6C67A]"
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </motion.div>
                  <div>
                    <h3 className="text-sm font-semibold text-[#5E1A2A] sm:text-base">
                      {item.title}
                    </h3>
                    {item.detail && (
                      <p className="mt-1 text-xs leading-relaxed text-[#52484A] sm:text-sm">
                        {item.detail}
                      </p>
                    )}
                  </div>
                </div>
              </RevealBlock>
            );
          })}
        </div>

        {/* External Examinations & Courses Handled */}
        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h3 className="font-display text-2xl font-semibold text-[#5E1A2A]">
              External Examinations
            </h3>
            <ul className="mt-5 space-y-3">
              {externalExaminations.map((exam, idx) => (
                <RevealBlock key={exam} delayMs={idx * 70}>
                  <li className="flex items-start gap-3 rounded-lg border border-[#C9A24A]/30 bg-white/75 p-3.5 text-sm text-[#1F1A1B]">
                    <span className="diamond-bullet mt-1.5" aria-hidden="true" />
                    <span>{exam}</span>
                  </li>
                </RevealBlock>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <h3 className="font-display text-2xl font-semibold text-[#5E1A2A]">
              Courses Handled
            </h3>

            <div className="mt-5 space-y-6">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7A5812]">
                  Management, Finance &amp; Commerce
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {coursesHandled.managementFinanceCommerce.map((course) => (
                    <MagneticPill key={course}>
                      <span className="inline-block rounded-full border border-[#C9A24A]/45 bg-white px-3.5 py-1.5 text-xs font-medium text-[#1F1A1B]">
                        {course}
                      </span>
                    </MagneticPill>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7A5812]">
                  Marketing, HR &amp; Leadership
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {coursesHandled.marketingHrLeadership.map((course) => (
                    <MagneticPill key={course}>
                      <span className="inline-block rounded-full border border-[#5E1A2A]/30 bg-[#5E1A2A]/5 px-3.5 py-1.5 text-xs font-medium text-[#5E1A2A]">
                        {course}
                      </span>
                    </MagneticPill>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
