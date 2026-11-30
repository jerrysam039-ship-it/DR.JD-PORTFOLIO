import { useEffect, useRef } from 'react';
import { featuredICCreate } from '../../data/research';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function NodeNetworkCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let progress = reducedMotion ? 1 : 0;

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      if (width === 0 || height === 0) return;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const nodes = featuredICCreate.networkNodes.map((n) => ({
        ...n,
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

      // Draw edges progressively
      const edgePhase = Math.min(progress * 1.4, 1);
      edges.forEach(([from, to], idx) => {
        const localProgress = Math.max(0, Math.min(1, edgePhase * 1.3 - idx * 0.12));
        if (localProgress <= 0) return;

        const curX = from.px + (to.px - from.px) * localProgress;
        const curY = from.py + (to.py - from.py) * localProgress;

        ctx.beginPath();
        ctx.moveTo(from.px, from.py);
        ctx.lineTo(curX, curY);
        ctx.strokeStyle = 'rgba(201, 162, 74, 0.72)';
        ctx.lineWidth = 1.75;
        ctx.stroke();

        // Arrowhead near target when complete
        if (localProgress > 0.92) {
          const angle = Math.atan2(to.py - from.py, to.px - from.px);
          const headLen = 7;
          const ax = to.px - Math.cos(angle) * 14;
          const ay = to.py - Math.sin(angle) * 14;
          ctx.beginPath();
          ctx.moveTo(ax, ay);
          ctx.lineTo(
            ax - headLen * Math.cos(angle - Math.PI / 6),
            ay - headLen * Math.sin(angle - Math.PI / 6)
          );
          ctx.lineTo(
            ax - headLen * Math.cos(angle + Math.PI / 6),
            ay - headLen * Math.sin(angle + Math.PI / 6)
          );
          ctx.closePath();
          ctx.fillStyle = '#E6C67A';
          ctx.fill();
        }
      });

      // Draw nodes and labels
      ctx.font = '500 12px Inter, system-ui, sans-serif';
      ctx.textAlign = 'center';

      nodes.forEach((node) => {
        ctx.beginPath();
        ctx.arc(node.px, node.py, 9, 0, Math.PI * 2);
        ctx.fillStyle = '#3A0F19';
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#C9A24A';
        ctx.stroke();

        // Wrap long labels cleanly
        const words = node.label.split(' ');
        const lines: string[] = [];
        let current = '';
        for (const w of words) {
          if ((current + ' ' + w).trim().length > 22) {
            lines.push(current.trim());
            current = w;
          } else {
            current = (current + ' ' + w).trim();
          }
        }
        if (current) lines.push(current);

        ctx.fillStyle = '#FBF7F0';
        lines.forEach((line, i) => {
          ctx.fillText(line, node.px, node.py + 24 + i * 15);
        });
      });

      if (!reducedMotion && progress < 1) {
        progress = Math.min(1, progress + 0.02);
        animId = requestAnimationFrame(draw);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          draw();
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(canvas);
    window.addEventListener('resize', draw);

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener('resize', draw);
    };
  }, [reducedMotion]);

  return (
    <div className="rounded-xl border border-[#C9A24A]/35 bg-[#3A0F19]/85 p-4 sm:p-6">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#E6C67A]">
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
