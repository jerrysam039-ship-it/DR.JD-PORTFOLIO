import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface Dot {
  x: number;
  y: number;
  baseAlpha: number;
  radius: number;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

export default function HeroDotCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;
    let dots: Dot[] = [];
    const ripples: Ripple[] = [];
    const mouse = { x: -9999, y: -9999 };
    let isLooping = false;

    const buildGrid = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const isMobile = width < 768;
      dots = [];
      if (isMobile) {
        const cols = 6;
        const rows = 6;
        const stepX = width / cols;
        const stepY = height / rows;
        for (let c = 0; c < cols; c++) {
          for (let r = 0; r < rows; r++) {
            dots.push({
              x: stepX * (c + 0.5),
              y: stepY * (r + 0.5),
              baseAlpha: 0.14,
              radius: 1.1,
            });
          }
        }
      } else {
        const spacing = 36;
        for (let x = spacing / 2; x < width; x += spacing) {
          for (let y = spacing / 2; y < height; y += spacing) {
            dots.push({
              x,
              y,
              baseAlpha: 0.14,
              radius: 1.25,
            });
          }
        }
      }
      drawFrame();
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const influenceRadius = 150;

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const dx = d.x - mouse.x;
        const dy = d.y - mouse.y;
        const dist = Math.hypot(dx, dy);

        let alpha = d.baseAlpha;
        let r = d.radius;
        let offsetX = 0;
        let offsetY = 0;

        if (dist < influenceRadius && dist > 0) {
          const factor = 1 - dist / influenceRadius;
          alpha = d.baseAlpha + factor * 0.55;
          r = d.radius + factor * 1.3;
          offsetX = (dx / dist) * factor * 4;
          offsetY = (dy / dist) * factor * 4;
        }

        ctx.beginPath();
        ctx.arc(d.x + offsetX, d.y + offsetY, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(201, 162, 74, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.radius += 3.2;
        rp.alpha *= 0.94;

        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(201, 162, 74, ${rp.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();

        if (rp.alpha < 0.02 || rp.radius > 220) {
          ripples.splice(i, 1);
        }
      }

      if (ripples.length > 0 || mouse.x > -1000) {
        animId = requestAnimationFrame(drawFrame);
      } else {
        isLooping = false;
      }
    };

    const ensureLoop = () => {
      if (!isLooping) {
        isLooping = true;
        animId = requestAnimationFrame(drawFrame);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (window.innerWidth < 768) return;
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      ensureLoop();
    };

    const onPointerDown = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        ripples.push({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          radius: 6,
          alpha: 0.35,
        });
        ensureLoop();
      }
    };

    const onPointerLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
      drawFrame();
    };

    buildGrid();

    window.addEventListener('resize', buildGrid);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', buildGrid);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [reducedMotion]);

  if (reducedMotion) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(201,162,74,0.12),transparent_55%)]"
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
