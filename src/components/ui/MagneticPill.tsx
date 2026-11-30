import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface MagneticPillProps {
  children: ReactNode;
  className?: string;
}

export function MagneticPill({ children, className = '' }: MagneticPillProps) {
  const reducedMotion = useReducedMotion();
  const [desktopInteractive, setDesktopInteractive] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 18 });
  const y = useSpring(rawY, { stiffness: 260, damping: 18 });

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') {
      setDesktopInteractive(false);
      return;
    }
    const update = () => {
      const fine = window.matchMedia?.('(pointer: fine)').matches ?? false;
      setDesktopInteractive(fine && window.innerWidth >= 768);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [reducedMotion]);

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!desktopInteractive || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = ((e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)) * 8;
    const dy = ((e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)) * 8;
    rawX.set(Math.max(-8, Math.min(8, dx)));
    rawY.set(Math.max(-8, Math.min(8, dy)));
  };

  const onMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  if (!desktopInteractive) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{ x, y }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
