import { Award, Languages, Shield } from 'lucide-react';
import { useRef, useState } from 'react';
import { memberships, recognitionCards } from '../../data/awards';
import { profile } from '../../data/profile';
import { RevealBlock } from '../ui/RevealBlock';
import { SectionHeader } from '../ui/SectionHeader';
import { TiltCard } from '../ui/TiltCard';

export function AwardsMembershipsSection() {
  const trackRef = useRef<HTMLDivElement>(null);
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
      className="bg-dot-grid-maroon bg-[#5E1A2A] py-20 text-[#FBF7F0] md:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeader
          eyebrow="RECOGNITION & AFFILIATIONS"
          title="Awards, Ambassadorships, Training &amp; Memberships"
          subtitle="Drag or scroll horizontally to explore awards, innovation ambassadorships, and specialized certifications."
          theme="dark"
        />

        {/* Horizontal drag-scroll snap track with TiltCard */}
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
            <RevealBlock key={card.title} delayMs={idx * 100} className="shrink-0 snap-start">
              <TiltCard className="group h-full w-[280px] rounded-xl border border-[#C9A24A]/40 bg-[#3A0F19]/85 p-6 sm:w-[320px]">
                <article>
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#E6C67A]">
                    <Award className="h-3.5 w-3.5 text-[#C9A24A]" aria-hidden="true" />
                    <span>{card.category}</span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-semibold leading-snug text-[#FBF7F0]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#FBF7F0]/80">{card.organization}</p>
                  {card.detail && (
                    <p className="mt-2 text-xs font-medium text-[#E6C67A]">{card.detail}</p>
                  )}
                </article>
              </TiltCard>
            </RevealBlock>
          ))}
        </div>

        {/* Memberships & Languages */}
        <div className="mt-14 grid grid-cols-1 gap-8 border-t border-[#C9A24A]/30 pt-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h3 className="flex items-center gap-2 font-display text-2xl font-semibold text-[#E6C67A]">
              <Shield className="h-5 w-5 text-[#C9A24A]" aria-hidden="true" />
              <span>Professional Memberships</span>
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {memberships.map((m, idx) => (
                <RevealBlock key={m} delayMs={idx * 70}>
                  <li className="flex h-full items-start gap-2.5 rounded-lg border border-[#C9A24A]/25 bg-[#3A0F19]/60 p-3.5 text-sm text-[#FBF7F0]/90">
                    <span className="diamond-bullet mt-1.5" aria-hidden="true" />
                    <span>{m}</span>
                  </li>
                </RevealBlock>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="flex items-center gap-2 font-display text-2xl font-semibold text-[#E6C67A]">
              <Languages className="h-5 w-5 text-[#C9A24A]" aria-hidden="true" />
              <span>Languages</span>
            </h3>
            <div className="mt-4 space-y-3">
              {profile.languages.map((lang, idx) => (
                <RevealBlock key={lang.name} delayMs={idx * 80}>
                  <div className="flex items-center justify-between rounded-lg border border-[#C9A24A]/25 bg-[#3A0F19]/60 px-4 py-3 text-sm">
                    <span className="font-semibold text-[#FBF7F0]">{lang.name}</span>
                    <span className="rounded-full border border-[#C9A24A]/50 bg-[#5E1A2A] px-3 py-0.5 text-xs font-medium text-[#E6C67A]">
                      {lang.proficiency}
                    </span>
                  </div>
                </RevealBlock>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
