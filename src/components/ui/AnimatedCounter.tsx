import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface AnimatedCounterProps {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  formatLocale?: boolean;
}

export function AnimatedCounter({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  formatLocale = false,
}: AnimatedCounterProps) {
  const reducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState<number>(reducedMotion ? value : 0);
  const [settled, setSettled] = useState(false);
  const elRef = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (reducedMotion) {
      setDisplayValue(value);
      return;
    }

    const el = elRef.current;
    if (!el || hasAnimated.current) return;

    const triggerCount = () => {
      if (hasAnimated.current) return;
      hasAnimated.current = true;

      const duration = 1100;
      const start = performance.now();

      const tick = (now: number) => {
        const elapsed = now - start;
        const t = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        setDisplayValue(value * eased);
        if (t < 1) {
          requestAnimationFrame(tick);
        } else {
          setDisplayValue(value);
          setSettled(true);
        }
      };

      requestAnimationFrame(tick);
    };

    const safetyTimer = window.setTimeout(triggerCount, 4000);

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          window.clearTimeout(safetyTimer);
          observer.disconnect();
          triggerCount();
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -10% 0px' }
    );

    observer.observe(el);
    return () => {
      window.clearTimeout(safetyTimer);
      observer.disconnect();
    };
  }, [value, reducedMotion]);

  const formatted =
    decimals > 0
      ? displayValue.toFixed(decimals)
      : formatLocale
        ? Math.round(displayValue).toLocaleString('en-US')
        : Math.round(displayValue).toString();

  return (
    <motion.span
      ref={elRef}
      className="inline-block"
      animate={
        !reducedMotion && settled
          ? { scale: [1, 1.04, 1] }
          : { scale: 1 }
      }
      transition={{ type: 'spring', stiffness: 300, damping: 15 }}
    >
      {prefix}
      {formatted}
      {suffix}
    </motion.span>
  );
}
