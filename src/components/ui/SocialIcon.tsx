import { GraduationCap, Linkedin } from 'lucide-react';
import type { SocialLinkItem } from '../../data/profile';

export function OrcidIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.5" />
      <path d="M8.5 10.5v5.5" />
      <circle cx="8.5" cy="7.5" r="0.6" fill="currentColor" />
      <path d="M12 16V10.5h2.3a2.75 2.75 0 0 1 0 5.5H12Z" />
    </svg>
  );
}

export function SocialIcon({
  socialKey,
  className = 'h-4 w-4',
}: {
  socialKey: SocialLinkItem['key'];
  className?: string;
}) {
  if (socialKey === 'scholar') {
    return <GraduationCap className={className} aria-hidden="true" />;
  }
  if (socialKey === 'linkedin') {
    return <Linkedin className={className} aria-hidden="true" />;
  }
  return <OrcidIcon className={className} />;
}
