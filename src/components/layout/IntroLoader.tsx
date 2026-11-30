import gsap from 'gsap';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const SESSION_KEY = 'daisy_portfolio_intro_seen';

export default function IntroLoader() {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return !sessionStorage.getItem(SESSION_KEY);
  });

  const rootRef = useRef<HTMLDivElement>(null);
  const grainRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const streakRef = useRef<HTMLDivElement>(null);
  const monoWrapRef = useRef<HTMLDivElement>(null);
  const rectStrokeRef = useRef<SVGRectElement>(null);
  const textStrokeRef = useRef<SVGTextElement>(null);
  const textFillRef = useRef<SVGTextElement>(null);
  const leakRef = useRef<HTMLDivElement>(null);
  const barTopRef = useRef<HTMLDivElement>(null);
  const barBottomRef = useRef<HTMLDivElement>(null);
  const leftCurtainRef = useRef<HTMLDivElement>(null);
  const rightCurtainRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const finish = useCallback(() => {
    if (typeof window !== 'undefined') {
      sessionStorage.setItem(SESSION_KEY, '1');
    }
    tlRef.current?.kill();
    setVisible(false);
  }, []);

  useEffect(() => {
    if (!visible) return;
    if (reducedMotion) {
      // Under prefers-reduced-motion: 0.3s fade only
      const ctx = gsap.context(() => {
        gsap.to(rootRef.current, {
          opacity: 0,
          duration: 0.3,
          ease: 'none',
          onComplete: finish,
        });
      }, rootRef);
      return () => ctx.revert();
    }

    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    const speedScale = isMobile ? 4.5 / 2.5 : 1; // Shortened to 2.5s under 768px

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ onComplete: finish });
      tl.timeScale(speedScale);
      tlRef.current = tl;

      // 0.0s: maroon screen + animated film grain
      tl.fromTo(grainRef.current, { opacity: 0 }, { opacity: 0.06, duration: 0.45 }, 0);

      // 0.3s: gold line expands from center + light streak
      tl.fromTo(
        lineRef.current,
        { scaleX: 0, opacity: 0.95 },
        { scaleX: 1, duration: 0.65, ease: 'power3.out' },
        0.3
      );
      tl.fromTo(
        streakRef.current,
        { x: '-120%', opacity: 0 },
        { x: '220%', opacity: 1, duration: 0.7, ease: 'power2.inOut' },
        0.35
      );

      // 0.8s: JD monogram emerges from blur 24px -> 0, scaling 1.15 -> 1
      tl.fromTo(
        monoWrapRef.current,
        { opacity: 0, scale: 1.15, filter: 'blur(24px)' },
        { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 0.8, ease: 'power2.out' },
        0.8
      );

      // 1.6s: gold stroke traces itself + fills with warm glow
      tl.fromTo(
        rectStrokeRef.current,
        { strokeDashoffset: 240 },
        { strokeDashoffset: 0, duration: 0.65, ease: 'power2.inOut' },
        1.6
      );
      tl.fromTo(
        textStrokeRef.current,
        { strokeDashoffset: 180 },
        { strokeDashoffset: 0, duration: 0.65, ease: 'power2.inOut' },
        1.65
      );
      tl.fromTo(
        textFillRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.45, ease: 'power2.out' },
        2.0
      );

      // 2.4s: diagonal light leak sweeps across (screen blend, opacity 0 -> 0.35 -> 0)
      tl.fromTo(
        leakRef.current,
        { opacity: 0, x: '-35%', y: '-25%' },
        {
          keyframes: [
            { opacity: 0.35, duration: 0.3 },
            { opacity: 0, x: '35%', y: '25%', duration: 0.45 },
          ],
          ease: 'power1.inOut',
        },
        2.4
      );

      // 2.8s: letterbox bars slide in top and bottom, hold 0.6s
      tl.fromTo(
        barTopRef.current,
        { y: '-100%' },
        { y: '0%', duration: 0.3, ease: 'power3.out' },
        2.8
      );
      tl.fromTo(
        barBottomRef.current,
        { y: '100%' },
        { y: '0%', duration: 0.3, ease: 'power3.out' },
        2.8
      );

      // 3.4s: letterbox bars slide out + curtain splits left and right with spring-like curve
      tl.to(barTopRef.current, { y: '-100%', duration: 0.3, ease: 'power2.in' }, 3.4);
      tl.to(barBottomRef.current, { y: '100%', duration: 0.3, ease: 'power2.in' }, 3.4);
      tl.to(
        [monoWrapRef.current, lineRef.current],
        { opacity: 0, duration: 0.25, ease: 'power1.out' },
        3.4
      );
      tl.to(
        leftCurtainRef.current,
        { x: '-105%', duration: 0.9, ease: 'power4.inOut' },
        3.55
      );
      tl.to(
        rightCurtainRef.current,
        { x: '105%', duration: 0.9, ease: 'power4.inOut' },
        3.55
      );
    }, rootRef);

    return () => ctx.revert();
  }, [visible, reducedMotion, finish]);

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      role="presentation"
      onClick={finish}
      title="Click or tap anywhere to skip opening sequence"
      className="intro-loader no-print fixed inset-0 z-[90] flex cursor-pointer items-center justify-center overflow-hidden"
    >
      <div
        ref={leftCurtainRef}
        className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-b from-[#1A050A] via-[#2A0912] to-[#3A0F19]"
      />
      <div
        ref={rightCurtainRef}
        className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-b from-[#1A050A] via-[#2A0912] to-[#3A0F19]"
      />

      <div
        ref={grainRef}
        aria-hidden="true"
        className="page-grain-overlay animate-grain-flicker pointer-events-none absolute inset-0 z-[2]"
      />

      <div
        ref={leakRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[3] opacity-0"
        style={{
          mixBlendMode: 'screen',
          background:
            'radial-gradient(ellipse at 50% 50%, rgba(230, 198, 122, 0.78) 0%, rgba(201, 162, 74, 0.25) 35%, transparent 70%)',
        }}
      />

      <div className="relative z-10 flex flex-col items-center gap-6 px-6 text-center">
        <div ref={monoWrapRef} className="opacity-0">
          <svg
            width="104"
            height="104"
            viewBox="0 0 64 64"
            aria-hidden="true"
            style={{ filter: 'drop-shadow(0 0 12px rgba(201, 162, 74, 0.28))' }}
          >
            <rect width="64" height="64" rx="14" fill="#5E1A2A" fillOpacity="0.9" />
            <rect
              ref={rectStrokeRef}
              x="2"
              y="2"
              width="60"
              height="60"
              rx="12"
              fill="none"
              stroke="#C9A24A"
              strokeWidth="1.5"
              strokeDasharray="240"
              strokeDashoffset="240"
            />
            <text
              ref={textStrokeRef}
              x="32"
              y="42"
              textAnchor="middle"
              fill="none"
              stroke="#E6C67A"
              strokeWidth="0.9"
              strokeDasharray="180"
              strokeDashoffset="180"
              fontFamily="'Lora', Georgia, 'Times New Roman', serif"
              fontSize="28"
              fontWeight="700"
              letterSpacing="1.5"
            >
              JD
            </text>
            <text
              ref={textFillRef}
              x="32"
              y="42"
              textAnchor="middle"
              fill="#C9A24A"
              opacity="0"
              fontFamily="'Lora', Georgia, 'Times New Roman', serif"
              fontSize="28"
              fontWeight="700"
              letterSpacing="1.5"
            >
              JD
            </text>
          </svg>
        </div>

        <div
          ref={lineRef}
          className="relative h-[1.5px] w-52 origin-center overflow-hidden bg-[#C9A24A]/85 sm:w-72"
          style={{ transform: 'scaleX(0)' }}
        >
          <div
            ref={streakRef}
            className="absolute inset-y-0 w-20 bg-gradient-to-r from-transparent via-[#FBF7F0] to-transparent"
          />
        </div>

        <p className="text-xs uppercase tracking-[0.28em] text-[#E6C67A]/75">
          Tap anywhere to skip
        </p>
      </div>

      <div
        ref={barTopRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[10vh] bg-black"
        style={{ transform: 'translateY(-100%)' }}
      />
      <div
        ref={barBottomRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[10vh] bg-black"
        style={{ transform: 'translateY(100%)' }}
      />
    </div>
  );
}
