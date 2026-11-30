import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const nodes = [
  { id: 'tech', label: 'Technological readiness', x: 85, y: 55 },
  { id: 'human', label: 'Human capability', x: 85, y: 145 },
  { id: 'org', label: 'Organisational readiness', x: 85, y: 235 },
  { id: 'agility', label: 'Entrepreneurial agility', x: 250, y: 145 },
  { id: 'innovation', label: 'Product / Process / Business-model innovation', x: 425, y: 145 },
];

const edges = [
  { id: 'e1', x1: 85, y1: 55, x2: 250, y2: 145 },
  { id: 'e2', x1: 85, y1: 145, x2: 250, y2: 145 },
  { id: 'e3', x1: 85, y1: 235, x2: 250, y2: 145 },
  { id: 'e4', x1: 250, y1: 145, x2: 425, y2: 145 },
];

export default function NodeNetworkCanvas() {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(reducedMotion);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion) {
      setVisible(true);
      return;
    }
    const el = wrapRef.current;
    if (!el) return;

    const safety = window.setTimeout(() => setVisible(true), 3000);
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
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

  return (
    <div
      ref={wrapRef}
      className="rounded-xl border border-[#C9A24A]/35 bg-[#3A0F19]/85 p-4 sm:p-6"
    >
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#E6C67A]">
        Conversion Pathway Model
      </p>

      <svg
        viewBox="0 0 520 290"
        className="h-auto w-full"
        role="img"
        aria-label="Diagram showing Technological readiness, Human capability, and Organisational readiness leading to Entrepreneurial agility, and in turn Product, Process, and Business-model innovation."
      >
        {/* Edges draw in with stroke-dashoffset + light pulse */}
        {edges.map((edge, idx) => (
          <g key={edge.id}>
            <motion.line
              x1={edge.x1}
              y1={edge.y1}
              x2={edge.x2}
              y2={edge.y2}
              stroke="#C9A24A"
              strokeOpacity="0.65"
              strokeWidth="1.75"
              initial={reducedMotion ? false : { pathLength: 0, opacity: 0 }}
              animate={visible ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
              transition={{ duration: 0.7, delay: 0.35 + idx * 0.14, ease: 'easeInOut' }}
            />
            {!reducedMotion && visible && (
              <motion.circle
                r="3.2"
                fill="#FBF7F0"
                initial={{ cx: edge.x1, cy: edge.y1, opacity: 0 }}
                animate={{
                  cx: [edge.x1, edge.x2],
                  cy: [edge.y1, edge.y2],
                  opacity: [0, 0.95, 0],
                }}
                transition={{
                  duration: 2.2,
                  delay: 0.9 + idx * 0.25,
                  repeat: Infinity,
                  repeatDelay: 1.2,
                  ease: 'easeInOut',
                }}
              />
            )}
          </g>
        ))}

        {/* Nodes pop in one at a time */}
        {nodes.map((node, idx) => (
          <motion.g
            key={node.id}
            initial={reducedMotion ? false : { scale: 0, opacity: 0 }}
            animate={visible ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
            transition={{
              type: 'spring',
              stiffness: 260,
              damping: 16,
              delay: idx * 0.12,
            }}
            style={{ transformOrigin: `${node.x}px ${node.y}px` }}
          >
            <circle
              cx={node.x}
              cy={node.y}
              r="9"
              fill="#3A0F19"
              stroke="#C9A24A"
              strokeWidth="2"
            />
            <text
              x={node.x}
              y={node.y + 24}
              textAnchor="middle"
              fill="#FBF7F0"
              fontSize="11"
              fontFamily="Inter, system-ui, sans-serif"
              fontWeight="500"
            >
              {node.id === 'innovation' ? (
                <>
                  <tspan x={node.x} dy="0">Product / Process /</tspan>
                  <tspan x={node.x} dy="14">Business-model innovation</tspan>
                </>
              ) : (
                node.label
              )}
            </text>
          </motion.g>
        ))}
      </svg>
    </div>
  );
}
