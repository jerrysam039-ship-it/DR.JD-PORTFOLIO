import { Copy, Mail, MapPin } from 'lucide-react';
import { profile } from '../../data/profile';
import { RevealBlock } from '../ui/RevealBlock';
import { SectionHeader } from '../ui/SectionHeader';

interface ContactSectionProps {
  onCopyEmail: () => void;
}

export function ContactSection({ onCopyEmail }: ContactSectionProps) {
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = profile.contact.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    onCopyEmail();
  };

  return (
    <section id="contact" className="bg-[#FBF7F0] py-20 text-[#1F1A1B] md:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeader
          eyebrow="CONTACT"
          title={profile.contact.heading}
          subtitle={profile.contact.subtext}
          theme="light"
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <RevealBlock className="lg:col-span-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7A5812]">
              Direct Academic Email (Click to Copy)
            </p>
            <button
              type="button"
              onClick={handleCopy}
              className="group relative mt-3 inline-flex min-h-[44px] max-w-full flex-wrap items-center gap-3 text-left font-display text-2xl font-semibold text-[#5E1A2A] sm:text-4xl md:text-[2.6rem]"
            >
              <Mail className="h-7 w-7 shrink-0 text-[#C9A24A]" aria-hidden="true" />
              <span className="relative break-all">
                {profile.contact.email}
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-[#C9A24A] transition-transform duration-300 group-hover:scale-x-100"
                />
              </span>
              <Copy
                className="h-5 w-5 shrink-0 text-[#7A5812] opacity-70 transition-opacity group-hover:opacity-100"
                aria-hidden="true"
              />
            </button>

            <p className="mt-6 flex items-start gap-2.5 text-sm leading-relaxed text-[#52484A] sm:text-base">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#7A5812]" aria-hidden="true" />
              <span>{profile.contact.institution}</span>
            </p>
          </RevealBlock>

          <RevealBlock delayMs={100} className="no-print lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7A5812]">
              Academic Profiles
            </p>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {profile.contact.socialLinks.map((social) => (
                <button
                  key={social.label}
                  type="button"
                  disabled
                  aria-disabled="true"
                  title={`${social.label} — Coming soon`}
                  className="inline-flex min-h-[44px] cursor-not-allowed items-center gap-2 rounded-full border border-[#C9A24A]/40 bg-[#F3ECE0] px-4 py-2 text-xs font-semibold text-[#52484A]"
                >
                  <span>{social.label}</span>
                  <span className="rounded-full bg-[#5E1A2A]/10 px-2 py-0.5 text-[10px] uppercase tracking-wider text-[#5E1A2A]">
                    Coming soon
                  </span>
                </button>
              ))}
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
