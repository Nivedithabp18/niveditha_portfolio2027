import { type ReactNode, useEffect, useRef } from 'react';

interface PageTransitionProps {
  children: ReactNode;
  className?: string;
}

/**
 * Optical blur-to-clear scroll focus transition: sections stay anchored in place
 * (no jarring bottom-to-top sliding) and sharpen smoothly from soft blur into
 * full clarity as they enter the viewport.
 */
export function PageTransition({ children, className = '' }: PageTransitionProps) {
  const outerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = outerRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    let rafId = 0;

    const update = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;

      // Sharpen progressively as the top enters the lower 78% of the viewport
      const enterRaw = (vh * 0.92 - rect.top) / (vh * 0.55);
      const enter = Math.max(0, Math.min(1, enterRaw));
      const easedEnter = 1 - Math.pow(1 - enter, 2.4);

      if (easedEnter >= 0.992) {
        el.style.filter = 'none';
        el.style.opacity = '1';
      } else {
        const blurPx = (1 - easedEnter) * 9;
        const opacity = 0.28 + 0.72 * easedEnter;
        el.style.filter = `blur(${blurPx.toFixed(2)}px)`;
        el.style.opacity = opacity.toFixed(3);
      }
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div ref={outerRef} className={`page-section-focus ${className}`}>
      {children}
    </div>
  );
}
