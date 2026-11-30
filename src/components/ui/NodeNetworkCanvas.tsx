import { useEffect, useRef, useState } from 'react';
import { featuredICCreate } from '../../data/research';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface NodeNetworkCanvasProps {
  activeStep?: number;
}

export default function NodeNetworkCanvas({ activeStep = 3 }: NodeNetworkCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();
  const [inView, setInView] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setInView(true);
      return;
    }
    const el = canvasRef.current;
    if (!el) return;

    const safety = window.setTimeout(() => setInView(true), 3000);
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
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

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let pulseT = 0;

    // Step mapping: which nodes are lit at each step (0..3)
    const litTarget =
      activeStep <= 0 ? 3 : activeStep === 1 ? 4 : 5;

    const renderFrame = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      if (width === 0 || height === 0) return;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const nodes = featuredICCreate.networkNodes.map((n, idx) => ({
        ...n,
        lit: reducedMotion || (inView && idx < litTarget),
        px: n.x * width,
        py: n.y * height,
      }));

      const [tech, human, org, agility, innovation] = nodes;
      const edges = [
        [tech, agility],
        [human, agility],
        [org, agility],
        [agility, innovation],
      ];

      // Draw edges + traveling gold light pulses
      edges.forEach(([from, to], idx) => {
        const edgeActive = from.lit && to.lit;
        ctx.beginPath();
        ctx.moveTo(from.px, from.py);
        ctx.lineTo(to.px, to.py);
        ctx.strokeStyle = edgeActive
          ? 'rgba(201, 162, 74, 0.78)'
          : 'rgba(201, 162, 74, 0.2)';
        ctx.lineWidth = edgeActive ? 1.85 : 1.1;
        ctx.stroke();

        // Traveling gold light pulse along active edges
        if (!reducedMotion && inView && edgeActive) {
          const t = (pulseT + idx * 0.22) % 1;
          const px = from.px + (to.px - from.px) * t;
          const py = from.py + (to.py - from.py) * t;
          ctx.beginPath();
          ctx.arc(px, py, 3.2, 0, Math.PI * 2);
          ctx.fillStyle = '#E6C67A';
          ctx.fill();
        }
      });

      // Draw nodes and crisp Inter labels
      ctx.font = '500 12px Inter, system-ui, sans-serif';
      ctx.textAlign = 'center';

      nodes.forEach((node) => {
        if (node.lit && !reducedMotion) {
          ctx.beginPath();
          ctx.arc(node.px, node.py, 15, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(201, 162, 74, 0.16)';
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(node.px, node.py, 9, 0, Math.PI * 2);
        ctx.fillStyle = node.lit ? '#5E1A2A' : '#3A0F19';
        ctx.fill();
        ctx.lineWidth = node.lit ? 2.2 : 1.4;
        ctx.strokeStyle = node.lit ? '#E6C67A' : 'rgba(201, 162, 74, 0.35)';
        ctx.stroke();

        // Wrap labels cleanly
        const words = node.label.split(' ');
        const lines: string[] = [];
        let current = '';
        for (const w of words) {
          if ((current + ' ' + w).trim().length > 21) {
            lines.push(current.trim());
            current = w;
          } else {
            current = (current + ' ' + w).trim();
          }
        }
        if (current) lines.push(current);

        ctx.fillStyle = node.lit ? '#FBF7F0' : 'rgba(232, 220, 203, 0.55)';
        lines.forEach((line, i) => {
          ctx.fillText(line, node.px, node.py + 24 + i * 15);
        });
      });

      if (!reducedMotion && inView) {
        pulseT = (pulseT + 0.008) % 1;
        animId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();
    window.addEventListener('resize', renderFrame);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', renderFrame);
    };
  }, [activeStep, inView, reducedMotion]);

  return (
    <div className="rounded-xl border border-[#C9A24A]/35 bg-[#3A0F19]/85 p-4 sm:p-6">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#C9A24A]">
        Conversion Pathway Model
      </p>
      <canvas
        ref={canvasRef}
        aria-label="Diagram showing Technological readiness, Human capability, and Organisational readiness leading to Entrepreneurial agility, and in turn Product, Process, and Business-model innovation."
        className="h-64 w-full sm:h-72"
      />
    </div>
  );
}
