import { useEffect, useRef, useState } from 'react';
import { TIMELINE_ENTRIES } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function TimelineSection() {
  const { ref: sectionRef, visible } = useScrollReveal<HTMLDivElement>(0.08);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [lineProgress, setLineProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportH = window.innerHeight;
      const start = viewportH * 0.78;
      const total = rect.height + viewportH * 0.25;
      const progress = Math.max(0, Math.min(1, (start - rect.top) / total));
      setLineProgress(progress * 100);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      id="experience"
      className="relative w-full py-20 sm:py-28 px-5 sm:px-8 md:px-10"
    >
      <div ref={sectionRef} className="max-w-[1200px] mx-auto">
        <div className={`curtain-reveal ${visible ? 'is-visible' : ''}`}>
          <h2 className="font-heading text-[32px] sm:text-[44px] md:text-[54px] leading-[1.03] tracking-[-0.025em] text-black uppercase mb-14 sm:mb-16 display-depth">
            MY EXPERIENCE AND{' '}
            <span className="text-[#DF2026] display-depth-red">
              ACHIEVEMENTS
            </span>
          </h2>
        </div>

        {/* Vertical interactive timeline with elevated cards */}
        <div ref={trackRef} className="relative pl-9 sm:pl-12 max-w-4xl">
          {/* Static vertical guide line */}
          <div
            className="absolute left-[7px] sm:left-[9px] top-3 bottom-3 w-[2.5px] rounded-full bg-black/12"
            aria-hidden="true"
          />
          {/* Scroll-linked vertical red progress line */}
          <div
            className="absolute left-[7px] sm:left-[9px] top-3 w-[2.5px] rounded-full bg-[#DF2026] shadow-[0_0_12px_rgba(223,32,38,0.45)] transition-[height] duration-150"
            style={{ height: `calc(${lineProgress}% - 12px)` }}
            aria-hidden="true"
          />

          <div className="space-y-6 sm:space-y-7">
            {TIMELINE_ENTRIES.map((entry, idx) => (
              <div
                key={entry.id}
                className={`relative reveal reveal-delay-${Math.min(
                  idx + 1,
                  4
                )} ${visible ? 'is-visible' : ''}`}
              >
                {/* Circular dot */}
                <span
                  className="absolute -left-[36px] sm:-left-[46px] top-7 w-4 h-4 rounded-full bg-black border-[3px] border-[#f8f8f6] ring-2 ring-black shadow-[0_4px_12px_rgba(0,0,0,0.2)] transition-all duration-300 hover:scale-125 hover:bg-[#DF2026] hover:ring-[#DF2026]"
                  aria-hidden="true"
                />

                <div className="rounded-2xl bg-white/90 backdrop-blur-sm border border-black/8 p-6 sm:p-7 shadow-[0_14px_34px_rgba(0,0,0,0.06)] hover:shadow-[0_22px_48px_rgba(0,0,0,0.1)] hover:border-[#DF2026]/35 hover:-translate-y-1 transition-all duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4">
                    <h3 className="font-heading text-[20px] sm:text-[23px] leading-snug text-black">
                      {entry.title}
                    </h3>
                    <span className="text-[13px] sm:text-[14px] text-[#DF2026] font-bold tabular-nums shrink-0">
                      {entry.period}
                    </span>
                  </div>

                  <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[14px] sm:text-[15px] text-black/75">
                    <span className="font-bold text-black/88">
                      {entry.organization}
                    </span>
                    {entry.meta && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums font-semibold">
                          {entry.meta}
                        </span>
                      </>
                    )}
                  </div>

                  <ul className="mt-3.5 space-y-2 text-[14px] sm:text-[15px] leading-[1.6] text-black/78">
                    {entry.highlights.map((item) => (
                      <li key={item} className="pl-4 relative">
                        <span
                          className="absolute left-0 top-[0.65em] w-1.5 h-1.5 rounded-full bg-[#DF2026]"
                          aria-hidden="true"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>

                  {entry.tech && (
                    <p className="mt-4 pt-3 border-t border-black/8 text-[13px] font-semibold text-black/58">
                      {entry.tech.join(' · ')}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
