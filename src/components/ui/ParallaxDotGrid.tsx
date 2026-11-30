import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function ParallaxDotGrid() {
  const bgRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const bgEl = bgRef.current;
    if (!bgEl || reducedMotion || typeof window === 'undefined') return;

    let rafId = 0;
    const onScroll = () => {
      if (window.innerWidth < 768) {
        bgEl.style.transform = '';
        return;
      }
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const rect = bgEl.parentElement?.getBoundingClientRect();
        if (!rect) return;
        bgEl.style.transform = `translate3d(0, ${(rect.top * 0.2).toFixed(1)}px, 0)`;
      });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, [reducedMotion]);

  return (
    <div
      ref={bgRef}
      aria-hidden="true"
      className="bg-dot-grid-maroon pointer-events-none absolute -inset-y-24 inset-x-0"
    />
  );
}
