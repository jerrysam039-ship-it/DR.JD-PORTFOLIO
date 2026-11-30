import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function SectionDivider() {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [active, setActive] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setActive(true);
      return;
    }
    const el = ref.current;
    if (!el) return;

    const safety = window.setTimeout(() => setActive(true), 3000);
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setActive(true);
          window.clearTimeout(safety);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => {
      window.clearTimeout(safety);
      observer.disconnect();
    };
  }, [reducedMotion]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="no-print relative h-[1px] w-full overflow-hidden bg-[#C9A24A]/25"
    >
      {!reducedMotion && (
        <div
          className={`absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-transparent via-[#E6C67A] to-transparent transition-transform duration-[1400ms] ease-out ${
            active ? 'translate-x-[110vw] opacity-100' : '-translate-x-40 opacity-0'
          }`}
        />
      )}
    </div>
  );
}
