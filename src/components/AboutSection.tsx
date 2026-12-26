import { useEffect, useRef } from 'react';
import { MARQUEE_TECH, PROFILE } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function AboutSection() {
  const { ref, visible } = useScrollReveal<HTMLDivElement>(0.12);
  const ribbonRef = useRef<HTMLDivElement | null>(null);

  const marqueeItems = [...MARQUEE_TECH, ...MARQUEE_TECH];

  // Subtle horizontal glide on tilted red tech strip while scrolling
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    let rafId = 0;

    const update = () => {
      const ribbonEl = ribbonRef.current;
      if (!ribbonEl) return;
      const vh = window.innerHeight || 1;
      const rect = ribbonEl.getBoundingClientRect();
      const centerDelta = (rect.top + rect.height / 2 - vh / 2) / vh;
      const shiftX = Math.max(-42, Math.min(42, -centerDelta * 50));
      ribbonEl.style.transform = `translate3d(${shiftX.toFixed(1)}px, 0, 0) rotate(-2deg)`;
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section
      id="about"
      className="relative w-full pt-20 sm:pt-28 md:pt-32 pb-16 sm:pb-24 overflow-x-clip"
    >
      <div
        ref={ref}
        className="relative z-10 max-w-[1040px] mx-auto px-5 sm:px-8 md:px-10 pt-4 sm:pt-6 pb-16 sm:pb-24"
      >
        {/* Horizontal HELLO! on top for mobile; flush perpendicular SVG on the left for sm+ */}
        <div className="flex flex-col sm:flex-row sm:items-stretch gap-3 sm:gap-6 md:gap-8">
          {/* Mobile horizontal HELLO! sitting cleanly above and parallel to the paragraph */}
          <div
            className={`sm:hidden select-none reveal-left ${
              visible ? 'is-visible' : ''
            }`}
            aria-hidden="true"
          >
            <span className="font-heading font-black text-[#DF2026] text-[44px] leading-[0.95] tracking-[-0.03em] block display-depth-red">
              HELLO!
            </span>
          </div>

          {/* Exact height-matched perpendicular HELLO! on the left for tablet & desktop */}
          <div
            className={`hidden sm:flex shrink-0 sm:w-[68px] md:w-[86px] items-stretch justify-center select-none reveal-left ${
              visible ? 'is-visible' : ''
            }`}
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 100 340"
              preserveAspectRatio="none"
              className="w-full h-full overflow-visible drop-shadow-[0_10px_22px_rgba(223,32,38,0.22)]"
            >
              <text
                x="50"
                y="170"
                textAnchor="middle"
                dominantBaseline="central"
                transform="rotate(-90 50 170)"
                textLength="328"
                lengthAdjust="spacingAndGlyphs"
                fill="#DF2026"
                style={{
                  fontFamily: "'Nunito', sans-serif",
                  fontWeight: 900,
                  fontSize: '104px',
                  letterSpacing: '-0.02em',
                }}
              >
                HELLO!
              </text>
            </svg>
          </div>

          <div
            className={`reveal reveal-delay-1 flex-1 min-w-0 flex items-center ${
              visible ? 'is-visible' : ''
            }`}
          >
            <p className="text-[18px] sm:text-[24px] md:text-[30px] leading-[1.38] tracking-[-0.015em] text-black/90 font-semibold">
              <span className="sr-only">HELLO! </span>
              Hey! I&apos;m{' '}
              <span className="font-heading text-black">{PROFILE.fullName}</span>, a{' '}
              {PROFILE.summary}
            </p>
          </div>
        </div>
      </div>

      {/* Tilted full-bleed red technology strip marquee */}
      <div
        ref={ribbonRef}
        className="relative z-20 w-[114%] -left-[7%] bg-[#DF2026] py-3.5 sm:py-4 shadow-[0_16px_38px_rgba(223,32,38,0.28)] marquee-wrapper will-change-transform"
        style={{ transform: 'rotate(-2deg)' }}
      >
        <div className="marquee-track">
          {marqueeItems.map((tech, index) => (
            <span
              key={`${tech}-${index}`}
              className="font-heading text-white text-[18px] sm:text-[24px] md:text-[28px] tracking-[0.04em] px-5 sm:px-7 whitespace-nowrap inline-flex items-center gap-5 sm:gap-7"
            >
              <span>{tech}</span>
              <span
                className="w-1.5 h-1.5 rounded-full bg-white/75 shrink-0"
                aria-hidden="true"
              />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
