import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface GoldToastProps {
  visible: boolean;
  message: string;
}

export function GoldToast({ visible, message }: GoldToastProps) {
  const reducedMotion = useReducedMotion();

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="no-print pointer-events-none fixed bottom-6 right-6 z-50"
    >
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.96 }}
            animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="flex items-center gap-2.5 rounded-full border border-[#C9A24A]/60 bg-[#3A0F19] px-4 py-2.5 text-sm font-medium text-[#FBF7F0] shadow-xl"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#C9A24A] text-[#3A0F19]">
              <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
            </span>
            <span>{message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
