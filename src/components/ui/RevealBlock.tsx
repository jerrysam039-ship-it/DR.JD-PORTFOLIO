import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface RevealBlockProps {
  children: ReactNode;
  delayMs?: number;
  className?: string;
}

/**
 * Reveals content once on viewport entry (threshold 0.05, rootMargin -10%)
 * with a 4-second safety net so mobile elements never stay stuck at opacity 0.
 */
export function RevealBlock({ children, delayMs = 0, className = '' }: RevealBlockProps) {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(reducedMotion);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion) {
      setVisible(true);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const safetyTimer = window.setTimeout(() => {
      setVisible(true);
    }, 4000);

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          window.clearTimeout(safetyTimer);
          observer.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -10% 0px' }
    );

    observer.observe(el);

    return () => {
      window.clearTimeout(safetyTimer);
      observer.disconnect();
    };
  }, [reducedMotion]);

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 24px, 0)',
        filter: visible ? 'blur(0px)' : 'blur(8px)',
        transition: `opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms, transform 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms, filter 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms`,
      }}
    >
      {children}
    </div>
  );
}
