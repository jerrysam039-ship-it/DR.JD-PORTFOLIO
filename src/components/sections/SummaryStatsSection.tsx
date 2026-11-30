import { Briefcase, MapPin } from 'lucide-react';
import { profile } from '../../data/profile';
import { AnimatedCounter } from '../ui/AnimatedCounter';
import { RevealBlock } from '../ui/RevealBlock';
import { SectionHeader } from '../ui/SectionHeader';

export function SummaryStatsSection() {
  return (
    <section id="summary" className="bg-[#FBF7F0] py-20 text-[#1F1A1B] md:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeader
          eyebrow="PROFESSIONAL SUMMARY"
          title="Academic Leadership & Research Profile"
          theme="light"
        />

        {/* Editorial Summary with Inter 600 maroon highlights + gold underline */}
        <RevealBlock>
          <p className="max-w-[65ch] font-sans text-base font-normal leading-[1.7] text-[#1F1A1B] md:text-[1.0625rem]">
            {profile.summarySegments.map((seg, idx) =>
              seg.highlight ? (
                <strong
                  key={idx}
                  className="font-semibold text-[#5E1A2A] underline decoration-[#C9A24A]/70 decoration-[1.5px] underline-offset-4"
                >
                  {seg.text}
                </strong>
              ) : (
                <span key={idx}>{seg.text}</span>
              )
            )}
          </p>
        </RevealBlock>

        {/* Stats Strip: 90ms stagger */}
        <div className="mt-14 grid grid-cols-2 divide-y divide-[#C9A24A]/35 border-y border-[#C9A24A]/40 sm:grid-cols-3 lg:grid-cols-6 lg:divide-x lg:divide-y-0">
          {profile.stats.map((stat, idx) => (
            <RevealBlock key={stat.label} delayMs={idx * 90} className="px-4 py-6 text-center">
              <div className="font-display text-4xl font-bold text-[#3A0F19] sm:text-[2.65rem]">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#52484A]">
                {stat.label}
              </p>
            </RevealBlock>
          ))}
        </div>

        {/* Highlighted Current Position Card */}
        <RevealBlock delayMs={120}>
          <div className="mt-14 rounded-xl border border-[#C9A24A]/50 bg-[#5E1A2A] p-6 text-[#FBF7F0] shadow-lg sm:p-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E6C67A]">
                  Current Position · {profile.currentPosition.period}
                </p>
                <h3 className="mt-2 flex items-center gap-2.5 font-display text-2xl font-semibold text-[#FBF7F0] sm:text-3xl">
                  <Briefcase className="h-5 w-5 text-[#C9A24A]" aria-hidden="true" />
                  <span>{profile.currentPosition.role}</span>
                </h3>
                <p className="mt-2 flex items-start gap-2 text-sm text-[#FBF7F0]/90 sm:text-base">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A24A]" aria-hidden="true" />
                  <span>{profile.currentPosition.institution}</span>
                </p>
              </div>
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#C9A24A]/60 bg-[#3A0F19] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#E6C67A]">
                <span className="h-2 w-2 rounded-full bg-[#C9A24A]" aria-hidden="true" />
                Active Leadership
              </span>
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
