import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { profile } from '../../data/profile';

const navLinks = [
  { label: 'Summary', href: '#summary' },
  { label: 'Career', href: '#career' },
  { label: 'IC-CREATE 2026', href: '#featured-research' },
  { label: 'Publications', href: '#publications' },
  { label: 'Presentations', href: '#presentations' },
  { label: 'Leadership', href: '#leadership' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#C9A24A]/20 bg-[#3A0F19]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-5 py-3.5 sm:px-8">
        <a
          href="#hero"
          className="flex items-center gap-3 text-[#FBF7F0] transition-opacity hover:opacity-90"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C9A24A]/60 font-display text-base font-bold tracking-wider text-[#E6C67A]">
            {profile.monogram}
          </span>
          <span className="hidden font-display text-lg font-semibold tracking-wide sm:inline">
            Dr. J. Josephine Daisy
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium uppercase tracking-[0.14em] text-[#FBF7F0]/85 transition-colors hover:text-[#E6C67A]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex items-center justify-center rounded-md border border-[#C9A24A]/40 p-2 text-[#FBF7F0] lg:hidden"
        >
          {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#C9A24A]/20 bg-[#3A0F19] px-5 py-4 lg:hidden"
        >
          <ul className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-1.5 text-sm font-medium uppercase tracking-[0.14em] text-[#FBF7F0]/90 hover:text-[#E6C67A]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
