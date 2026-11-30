import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface AnimatedCounterProps {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  formatLocale?: boolean;
  durationMs?: number;
  active?: boolean;
  onSettled?: () => void;
}

export function AnimatedCounter({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  formatLocale = false,
  durationMs = 2000,
  active,
  onSettled,
}: AnimatedCounterProps) {
  const reducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState<number>(reducedMotion ? value : 0);
  const [settled, setSettled] = useState(false);
  const elRef = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  const runCount = () => {
    if (hasAnimated.current) return;
    hasAnimated.current = true;

    const start = performance.now();
    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / durationMs, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplayValue(value * eased);
      if (t < 1) {
        requestAnimationFrame(tick);
      } else {
        setDisplayValue(value);
        setSettled(true);
        onSettled?.();
      }
    };
    requestAnimationFrame(tick);
  };

  useEffect(() => {
    if (reducedMotion) {
      setDisplayValue(value);
      return;
    }

    if (active !== undefined) {
      if (active) runCount();
      return;
    }

    const el = elRef.current;
    if (!el || hasAnimated.current) return;

    const safetyTimer = window.setTimeout(runCount, 3000);

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          window.clearTimeout(safetyTimer);
          observer.disconnect();
          runCount();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => {
      window.clearTimeout(safetyTimer);
      observer.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, reducedMotion, active]);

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
      animate={!reducedMotion && settled ? { scale: [1, 1.12, 1] } : { scale: 1 }}
      transition={{ type: 'spring', stiffness: 320, damping: 16 }}
    >
      {prefix}
      {formatted}
      {suffix}
    </motion.span>
  );
}
