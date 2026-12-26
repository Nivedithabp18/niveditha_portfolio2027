import { useEffect, useState } from 'react';

const SECTIONS = [
  { id: 'top', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'projects', label: 'Projects' },
] as const;

export function SectionRail() {
  const [activeId, setActiveId] = useState<string>('top');

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveId(id);
            }
          });
        },
        { rootMargin: '-42% 0px -42% 0px', threshold: 0 }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((o) => o.disconnect());
    };
  }, []);

  return (
    <nav
      aria-label="Section navigation"
      className="hidden lg:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3"
    >
      {SECTIONS.map((sec) => {
        const active = activeId === sec.id;
        return (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            aria-label={`Jump to ${sec.label}`}
            className="group flex items-center gap-2.5 py-0.5"
          >
            <span
              className={`text-[11px] font-heading tracking-wide transition-all duration-200 px-2.5 py-0.5 rounded-full bg-black/85 text-white backdrop-blur-sm shadow-md ${
                active
                  ? 'opacity-100 translate-x-0'
                  : 'opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 pointer-events-none'
              }`}
            >
              {sec.label}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 border shadow-sm ${
                active
                  ? 'w-2.5 h-2.5 bg-[#DF2026] border-[#DF2026] scale-110'
                  : 'w-2 h-2 bg-black/20 border-black/15 group-hover:bg-[#DF2026] group-hover:border-[#DF2026]'
              }`}
            />
          </a>
        );
      })}
    </nav>
  );
}
