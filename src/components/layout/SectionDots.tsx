import { useEffect, useState } from 'react';

const sections = [
  { id: 'hero', label: 'Hero' },
  { id: 'summary', label: 'Summary' },
  { id: 'specializations', label: 'Specializations' },
  { id: 'career', label: 'Career & Qualifications' },
  { id: 'international', label: 'International' },
  { id: 'featured-research', label: 'IC-CREATE 2026' },
  { id: 'publications', label: 'Publications' },
  { id: 'presentations', label: 'Presentations' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'ventures', label: 'Ventures' },
  { id: 'awards', label: 'Awards & Memberships' },
  { id: 'contact', label: 'Contact' },
];

export function SectionDots() {
  const [activeId, setActiveId] = useState('hero');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0.1, 0.3, 0.6] }
    );

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Section progress"
      className="section-dots no-print fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-3 xl:flex"
    >
      {sections.map((sec) => {
        const isActive = activeId === sec.id;
        return (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            aria-label={`Jump to ${sec.label}`}
            title={sec.label}
            className="group flex items-center justify-end gap-2 p-1"
          >
            <span className="pointer-events-none rounded bg-[#3A0F19]/90 px-2 py-0.5 text-xs font-medium text-[#FBF7F0] opacity-0 transition-opacity group-hover:opacity-100">
              {sec.label}
            </span>
            <span
              className={`block rounded-full border transition-transform duration-200 ${
                isActive
                  ? 'h-3 w-3 scale-110 border-[#C9A24A] bg-[#C9A24A]'
                  : 'h-2 w-2 border-[#C9A24A]/60 bg-transparent group-hover:scale-125 group-hover:bg-[#C9A24A]/40'
              }`}
            />
          </a>
        );
      })}
    </nav>
  );
}
