import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  booksAndChapters,
  publications,
  type PublicationType,
} from '../../data/research';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { RevealBlock } from '../ui/RevealBlock';
import { SectionHeader } from '../ui/SectionHeader';

const publicationTypes: Array<'All' | PublicationType> = [
  'All',
  'Journal',
  'Conference',
  'Book',
  'Chapter',
];

export function PublicationsSection() {
  const reducedMotion = useReducedMotion();
  const [query, setQuery] = useState('');
  const [selectedType, setSelectedType] = useState<'All' | PublicationType>('All');
  const [selectedYear, setSelectedYear] = useState<string>('All');

  const years = useMemo(() => {
    const unique = Array.from(new Set(publications.map((p) => p.year)));
    const numeric = unique.filter((y) => y !== 'Year not stated').sort((a, b) => Number(b) - Number(a));
    const hasUnstated = unique.includes('Year not stated');
    return ['All', ...numeric, ...(hasUnstated ? ['Year not stated'] : [])];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return publications.filter((pub) => {
      const matchesType = selectedType === 'All' || pub.type === selectedType;
      const matchesYear = selectedYear === 'All' || pub.year === selectedYear;
      const matchesQuery =
        !q ||
        pub.title.toLowerCase().includes(q) ||
        pub.venue.toLowerCase().includes(q) ||
        pub.year.toLowerCase().includes(q) ||
        String(pub.number) === q;
      return matchesType && matchesYear && matchesQuery;
    });
  }, [query, selectedType, selectedYear]);

  const resetFilters = () => {
    setQuery('');
    setSelectedType('All');
    setSelectedYear('All');
  };

  return (
    <section id="publications" className="bg-[#FBF7F0] py-20 text-[#1F1A1B] md:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeader
          eyebrow="RESEARCH OUTPUT"
          title="41 peer-reviewed works (2011–2026)"
          theme="light"
        />

        {/* #10 Filter controls fade in first */}
        <RevealBlock>
          <div className="no-print mb-8 rounded-xl border border-[#C9A24A]/40 bg-white/85 p-4 shadow-sm sm:p-5">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-center">
              <div className="relative md:col-span-5">
                <label htmlFor="pub-search" className="sr-only">
                  Search publications
                </label>
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5E1A2A]"
                  aria-hidden="true"
                />
                <input
                  id="pub-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search title, journal, or year…"
                  className="min-h-[44px] w-full rounded-lg border border-[#C9A24A]/45 bg-[#FBF7F0] py-2.5 pl-10 pr-4 text-sm text-[#1F1A1B] placeholder:text-[#52484A]/70"
                />
              </div>

              <div className="flex flex-wrap gap-2 md:col-span-5" role="group" aria-label="Filter by publication type">
                {publicationTypes.map((type) => {
                  const active = selectedType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setSelectedType(type)}
                      aria-pressed={active}
                      className={`min-h-[44px] rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                        active
                          ? 'bg-[#5E1A2A] text-[#FBF7F0]'
                          : 'border border-[#C9A24A]/45 bg-[#FBF7F0] text-[#5E1A2A] hover:bg-[#F3ECE0]'
                      }`}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>

              <div className="md:col-span-2">
                <label htmlFor="pub-year" className="sr-only">
                  Filter by year
                </label>
                <select
                  id="pub-year"
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(e.target.value)}
                  className="min-h-[44px] w-full rounded-lg border border-[#C9A24A]/45 bg-[#FBF7F0] px-3 py-2.5 text-xs font-semibold text-[#5E1A2A]"
                >
                  {years.map((y) => (
                    <option key={y} value={y}>
                      {y === 'All' ? 'All Years' : y}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#C9A24A]/25 pt-3 text-xs text-[#52484A]">
              <div className="flex items-center gap-2" aria-live="polite">
                <span>Showing</span>
                <span className="relative inline-flex h-6 min-w-[2rem] items-center justify-center overflow-hidden rounded-full bg-[#5E1A2A] px-2.5 font-semibold text-[#E6C67A]">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={filtered.length}
                      initial={reducedMotion ? false : { y: 14, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={reducedMotion ? undefined : { y: -14, opacity: 0 }}
                      transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                      className="inline-block"
                    >
                      {filtered.length}
                    </motion.span>
                  </AnimatePresence>
                </span>
                <span>of {publications.length} works</span>
              </div>

              {(query || selectedType !== 'All' || selectedYear !== 'All') && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex min-h-[44px] items-center gap-1 px-2 font-semibold text-[#5E1A2A] hover:underline"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Clear filters</span>
                </button>
              )}
            </div>
          </div>
        </RevealBlock>

        {/* Papers stacking (y: -12 -> 0 settle, 40ms stagger first 12 only) + spring layout reorder */}
        {filtered.length === 0 ? (
          <div className="rounded-xl border border-[#C9A24A]/35 bg-white/70 p-10 text-center">
            <p className="font-display text-xl font-semibold text-[#3A0F19]">
              No matching publications found.
            </p>
            <p className="mt-1 text-sm text-[#52484A]">
              Try clearing your search query or selecting a different year or type.
            </p>
          </div>
        ) : (
          <ol className="space-y-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((pub, idx) => (
                <motion.li
                  key={pub.number}
                  layout={!reducedMotion}
                  initial={reducedMotion ? false : { opacity: 0, y: -12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  exit={reducedMotion ? undefined : { opacity: 0, scale: 0.96 }}
                  transition={
                    reducedMotion
                      ? { duration: 0.15 }
                      : {
                          type: 'spring',
                          stiffness: 300,
                          damping: 26,
                          delay: idx < 12 ? idx * 0.04 : 0,
                        }
                  }
                  className="flex flex-col justify-between gap-3 rounded-lg border border-[#C9A24A]/30 bg-white/85 p-4 transition-colors hover:border-[#C9A24A] sm:flex-row sm:items-start sm:p-5"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#C9A24A]/50 bg-[#FBF7F0] text-xs font-bold text-[#5E1A2A]">
                      {pub.number}
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold leading-snug text-[#1F1A1B] sm:text-base">
                        {pub.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#52484A] sm:text-sm">
                        {pub.venue}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2 pl-10 sm:pl-0">
                    <span className="rounded-full border border-[#C9A24A]/45 bg-[#FBF7F0] px-2.5 py-0.5 text-xs font-semibold text-[#5E1A2A]">
                      {pub.type}
                    </span>
                    <span className="rounded-full bg-[#5E1A2A] px-2.5 py-0.5 text-xs font-semibold text-[#FBF7F0]">
                      {pub.year}
                    </span>
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>
          </ol>
        )}

        {/* Books & Chapters Subsection */}
        <div className="mt-16">
          <h3 className="flex items-center gap-2.5 font-display text-[clamp(1.25rem,2vw,1.6rem)] font-semibold text-[#3A0F19]">
            <BookOpen className="h-5 w-5 text-[#5E1A2A]" aria-hidden="true" />
            <span>Books, Chapters &amp; Editorial Review</span>
          </h3>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {booksAndChapters.map((item, idx) => (
              <RevealBlock key={item.title} delayMs={idx * 80}>
                <div className="h-full rounded-xl border border-[#C9A24A]/35 bg-white/85 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5E1A2A]">
                    {item.category}
                  </p>
                  <h4 className="mt-1.5 font-display text-xl font-semibold text-[#3A0F19]">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#52484A]">{item.details}</p>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
