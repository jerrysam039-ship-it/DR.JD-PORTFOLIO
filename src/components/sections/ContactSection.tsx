import { motion } from 'framer-motion';
import { Copy, Mail, MapPin } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { profile } from '../../data/profile';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { RevealBlock } from '../ui/RevealBlock';
import { SectionHeader } from '../ui/SectionHeader';
import { SocialIcon } from '../ui/SocialIcon';

interface ContactSectionProps {
  onCopyEmail: () => void;
}

export function ContactSection({ onCopyEmail }: ContactSectionProps) {
  const reducedMotion = useReducedMotion();
  const emailRef = useRef<HTMLButtonElement>(null);
  const [emailVisible, setEmailVisible] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setEmailVisible(true);
      return;
    }
    const el = emailRef.current;
    if (!el) return;

    const safety = window.setTimeout(() => setEmailVisible(true), 3000);
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setEmailVisible(true);
          window.clearTimeout(safety);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => {
      window.clearTimeout(safety);
      observer.disconnect();
    };
  }, [reducedMotion]);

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

  const emailChars = profile.contact.email.split('');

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
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5E1A2A]">
              Direct Academic Email (Click to Copy)
            </p>
            <button
              ref={emailRef}
              type="button"
              onClick={handleCopy}
              aria-label={`Copy email address ${profile.contact.email}`}
              className="group relative mt-3 inline-flex min-h-[44px] max-w-full flex-wrap items-center gap-3 text-left font-display text-2xl font-semibold text-[#3A0F19] sm:text-4xl md:text-[2.5rem]"
            >
              <Mail className="h-7 w-7 shrink-0 text-[#5E1A2A]" aria-hidden="true" />
              <span className="relative break-all">
                {reducedMotion ? (
                  profile.contact.email
                ) : (
                  <span>
                    {emailChars.map((ch, idx) => (
                      <motion.span
                        key={`${ch}-${idx}`}
                        aria-hidden="true"
                        initial={{ opacity: 0 }}
                        animate={emailVisible ? { opacity: 1 } : { opacity: 0 }}
                        transition={{ duration: 0.2, delay: idx * 0.025 }}
                      >
                        {ch}
                      </motion.span>
                    ))}
                  </span>
                )}
                <motion.span
                  aria-hidden="true"
                  initial={reducedMotion ? false : { scaleX: 0 }}
                  animate={emailVisible ? { scaleX: 1 } : { scaleX: 0 }}
                  transition={{ duration: 0.6, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-[#C9A24A] transition-transform duration-300 group-hover:scale-x-100"
                />
              </span>
              <Copy
                className="h-5 w-5 shrink-0 text-[#5E1A2A] opacity-70 transition-opacity group-hover:opacity-100"
                aria-hidden="true"
              />
            </button>

            <p className="mt-6 flex items-start gap-2.5 text-sm leading-relaxed text-[#1F1A1B] sm:text-base">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#5E1A2A]" aria-hidden="true" />
              <span>{profile.contact.institution}</span>
            </p>
          </div>

          <RevealBlock delayMs={100} className="no-print lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5E1A2A]">
              Academic Profiles
            </p>
            <div className="mt-3 flex flex-wrap gap-3">
              {profile.contact.socialLinks.map((social) => (
                <a
                  key={social.key}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-[#C9A24A]/60 bg-white px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#3A0F19] shadow-sm transition-colors hover:border-[#5E1A2A] hover:bg-[#F3ECE0]"
                >
                  <SocialIcon socialKey={social.key} className="h-4 w-4 text-[#5E1A2A]" />
                  <span className="relative pb-0.5">
                    {social.label}
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[#C9A24A] transition-transform duration-300 group-hover:scale-x-100"
                    />
                  </span>
                </a>
              ))}
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
