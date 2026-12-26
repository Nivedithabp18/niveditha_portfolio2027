import { type MouseEvent, useEffect, useRef, useState } from 'react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

function clamp01(value: number) {
  return Math.max(0, Math.min(1, value));
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

export function SkillsSection() {
  const runwayRef = useRef<HTMLElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [stepPx, setStepPx] = useState(24);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const sync = () => setStepPx(mq.matches ? 28 : 18);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      const el = runwayRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const raw = clamp01(-rect.top / scrollable);
      setScrollProgress(raw);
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

  const handleCardMouseMove = (event: MouseEvent<HTMLElement>) => {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
    card.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
  };

  // Smooth scroll to a specific card's settled slot when clicking a progress dot or peeking card
  const scrollToCard = (index: number) => {
    const el = runwayRef.current;
    if (!el) return;
    const scrollable = el.offsetHeight - window.innerHeight;
    const targetProgress = index === 0 ? 0 : Math.min(1, index / 3 + 0.04);
    const top =
      el.getBoundingClientRect().top +
      window.scrollY +
      scrollable * targetProgress;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  // Unified GPU-composited stacking deck transform on all devices (mobile, tablet, desktop)
  const getCardStyle = (idx: number) => {
    const totalTransitions = SKILL_CATEGORIES.length - 1; // 3
    const enterStart = (idx - 1) / totalTransitions + 0.04;
    const enterEnd = idx / totalTransitions - 0.02;

    let translateY = idx * stepPx;
    let opacity = 1;

    if (idx > 0) {
      const localEnter = easeOutCubic(
        clamp01((scrollProgress - enterStart) / (enterEnd - enterStart))
      );
      const startBelow = 380;
      translateY = startBelow + (idx * stepPx - startBelow) * localEnter;
      opacity = clamp01(localEnter * 1.45);
    }

    let buriedAmount = 0;
    for (let next = idx + 1; next < SKILL_CATEGORIES.length; next++) {
      const nStart = (next - 1) / totalTransitions + 0.04;
      const nEnd = next / totalTransitions - 0.02;
      buriedAmount += easeOutCubic(
        clamp01((scrollProgress - nStart) / (nEnd - nStart))
      );
    }

    const scale = 1 - buriedAmount * 0.028;

    return {
      transform: `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`,
      opacity,
      zIndex: (idx + 1) * 10,
      pointerEvents: opacity < 0.2 ? ('none' as const) : ('auto' as const),
    };
  };

  const activeIdx = Math.min(
    SKILL_CATEGORIES.length - 1,
    Math.max(0, Math.floor(scrollProgress * SKILL_CATEGORIES.length))
  );

  return (
    <section
      ref={runwayRef}
      id="skills"
      className="relative w-full h-[280vh] lg:h-[310vh] px-5 sm:px-8 md:px-10"
    >
      {/* Pinned viewport stage active on ALL devices (mobile, tablet, desktop) */}
      <div className="max-w-[1200px] mx-auto sticky top-0 h-[100svh] flex items-center pt-14 lg:pt-0">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center">
          {/* Header Column: WHAT / I DO + description pinned above on mobile, left on desktop */}
          <div className="lg:col-span-5">
            <h2 className="font-heading text-[40px] sm:text-[56px] md:text-[66px] lg:text-[74px] leading-[0.95] tracking-[-0.03em] text-black display-depth">
              <span className="block">WHAT</span>
              <span className="block">
                I <span className="text-[#DF2026] display-depth-red">DO</span>
              </span>
            </h2>

            <p className="mt-3 sm:mt-4 lg:mt-5 text-[14px] sm:text-[16px] lg:text-[17px] font-semibold leading-[1.55] lg:leading-[1.65] text-black/75 max-w-sm">
              From responsive React frontends to cloud-backed APIs and local LLM
              integrations, I focus on writing clean, dependable software.
            </p>

            {/* Interactive progress dots on all devices */}
            <div className="flex items-center gap-2 mt-4 sm:mt-6 lg:mt-8">
              {SKILL_CATEGORIES.map((cat, idx) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => scrollToCard(idx)}
                  aria-label={`Jump to ${cat.title}`}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === activeIdx
                      ? 'w-8 bg-[#DF2026]'
                      : idx < activeIdx
                        ? 'w-3 bg-black/55 hover:bg-black'
                        : 'w-3 bg-black/18 hover:bg-black/40'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right/Bottom Column: Unified scroll-driven stacking card deck */}
          <div className="lg:col-span-7">
            <div className="relative h-[320px] sm:h-[360px] lg:h-[420px] xl:h-[440px] w-full">
              {SKILL_CATEGORIES.map((category, idx) => (
                <article
                  key={category.id}
                  onMouseMove={handleCardMouseMove}
                  onClick={() => {
                    if (idx < activeIdx) scrollToCard(idx);
                  }}
                  style={getCardStyle(idx)}
                  className={`skill-card absolute top-0 left-0 right-0 rounded-2xl bg-gradient-to-br from-[#262629] via-[#1c1c1f] to-[#121214] border border-white/15 p-5 sm:p-6 lg:p-7 xl:p-8 text-white shadow-[0_-12px_34px_rgba(0,0,0,0.22),0_26px_54px_rgba(0,0,0,0.24)] origin-top transition-colors duration-300 hover:border-[#DF2026]/55 will-change-transform ${
                    idx < activeIdx ? 'cursor-pointer' : ''
                  }`}
                >
                  <div className="relative z-10">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-heading text-[18px] sm:text-[21px] lg:text-[23px] xl:text-[25px] tracking-[0.01em] text-white">
                        {category.title}
                      </h3>
                      <span
                        className={`text-[11px] sm:text-[12px] font-bold tabular-nums shrink-0 px-2.5 py-0.5 rounded-full border transition-all duration-300 ${
                          idx === activeIdx
                            ? 'bg-[#DF2026] text-white border-[#DF2026]'
                            : 'bg-white/[0.06] text-[#DF2026] border-white/10'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                    </div>

                    <p className="mt-2 sm:mt-3 text-[13px] sm:text-[14px] lg:text-[15px] leading-[1.55] lg:leading-[1.65] text-white/75 max-w-xl">
                      {category.description}
                    </p>

                    <div className="mt-3.5 sm:mt-4 lg:mt-5 pt-3 sm:pt-4 border-t border-white/12 flex flex-wrap gap-1.5 sm:gap-2">
                      {category.skills.map((skill) => (
                        <span
                          key={skill}
                          className="inline-block text-[11.5px] sm:text-[12.5px] lg:text-[13px] font-semibold text-white/95 bg-white/[0.08] border border-white/12 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg shadow-[0_4px_12px_rgba(0,0,0,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#DF2026] hover:border-[#DF2026]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
