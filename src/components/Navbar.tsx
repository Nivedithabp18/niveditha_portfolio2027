import { useEffect, useState } from 'react';
import { Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setScrolled(scrollTop > 40);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      {/* Thin red scroll progress indicator */}
      <div
        className="fixed top-0 left-0 right-0 z-50 h-[2.5px] bg-transparent pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="h-full bg-[#DF2026] shadow-[0_0_12px_rgba(223,32,38,0.55)] transition-[width] duration-75"
          style={{ width: `${progress}%` }}
        />
      </div>

      <header
        className={`fixed top-0 left-0 right-0 z-40 w-full px-5 sm:px-8 md:px-10 transition-all duration-300 ${
          scrolled
            ? 'py-3 bg-[#f8f8f6]/85 backdrop-blur-lg shadow-[0_4px_24px_rgba(0,0,0,0.05)] border-b border-black/5'
            : 'py-4 sm:py-5 bg-transparent'
        }`}
      >
        <div className="max-w-[1440px] mx-auto flex justify-between items-center gap-6">
          {/* Keep existing uploaded smiley bp logo */}
          <a
            href="#top"
            onClick={closeMenu}
            aria-label="Niveditha B P Home"
            className="flex items-center whitespace-nowrap shrink-0 hover:opacity-75 transition-opacity"
          >
            <img
              src="/assets/aistudio/logo_c6d37957.png"
              alt="bp logo"
              className="h-9 sm:h-11 w-auto object-contain mix-blend-multiply select-none"
            />
          </a>

          {/* Exact reference top-right nav: About, Projects, GitHub, LinkedIn, Red Email */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-5 lg:gap-6 shrink-0"
          >
            <a
              href="#about"
              className="text-[14px] font-bold text-black hover:text-[#DF2026] transition-colors whitespace-nowrap shrink-0"
            >
              About
            </a>
            <a
              href="#projects"
              className="text-[14px] font-bold text-black hover:text-[#DF2026] transition-colors whitespace-nowrap shrink-0 mr-1"
            >
              Projects
            </a>

            <div className="flex items-center gap-2.5">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="w-9 h-9 rounded-full bg-black border border-black text-white shadow-[0_6px_16px_rgba(0,0,0,0.18)] flex items-center justify-center hover:bg-[#DF2026] hover:border-[#DF2026] hover:-translate-y-0.5 transition-all duration-200"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.55v-2.16c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.95 10.95 0 0 1 5.76 0c2.19-1.49 3.15-1.18 3.15-1.18.63 1.58.24 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .3.21.66.8.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                </svg>
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="w-9 h-9 rounded-full bg-white/95 border border-black/10 text-black shadow-[0_4px_14px_rgba(0,0,0,0.08)] flex items-center justify-center hover:bg-black hover:text-white hover:-translate-y-0.5 transition-all duration-200"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S.02 4.88.02 3.5C.02 2.12 1.13 1 2.5 1s2.48 1.12 2.48 2.5ZM.5 8h4v14h-4V8Zm7.5 0h3.84v1.91h.05c.53-1.01 1.84-2.08 3.79-2.08 4.05 0 4.8 2.67 4.8 6.13V22h-4v-7.14c0-1.7-.03-3.89-2.37-3.89-2.37 0-2.73 1.85-2.73 3.77V22h-4V8Z" />
                </svg>
              </a>
              <a
                href={PROFILE.emailHref}
                aria-label="Email Niveditha B P"
                className="w-9 h-9 rounded-full bg-[#DF2026] text-white shadow-[0_6px_18px_rgba(223,32,38,0.34)] flex items-center justify-center hover:bg-black hover:-translate-y-0.5 transition-all duration-200"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </nav>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="md:hidden flex flex-col justify-center items-center gap-[5px] p-2 -mr-2 cursor-pointer"
          >
            <span
              className={`block w-6 h-[2px] bg-black transition-all duration-300 ${
                menuOpen ? 'rotate-45 translate-y-[7px]' : ''
              }`}
            />
            <span
              className={`block w-6 h-[2px] bg-black transition-all duration-300 ${
                menuOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block w-6 h-[2px] bg-black transition-all duration-300 ${
                menuOpen ? '-rotate-45 -translate-y-[7px]' : ''
              }`}
            />
          </button>
        </div>
      </header>

      {/* Mobile Navigation Overlay */}
      <div
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-30 bg-[#f8f8f6]/96 backdrop-blur-lg flex flex-col justify-center items-start px-8 gap-6 md:hidden transition-opacity duration-300 ${
          menuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        {[
          { label: 'About', href: '#about' },
          { label: 'Experience', href: '#experience' },
          { label: 'Certificates', href: '#certificates' },
          { label: 'Projects', href: '#projects' },
        ].map((link) => (
          <a
            key={link.href}
            href={link.href}
            tabIndex={menuOpen ? 0 : -1}
            onClick={closeMenu}
            className="font-heading text-[32px] text-black hover:text-[#DF2026] transition-colors leading-tight"
          >
            {link.label}
          </a>
        ))}

        <div className="mt-4 flex items-center gap-3">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            tabIndex={menuOpen ? 0 : -1}
            aria-label="GitHub profile"
            className="w-11 h-11 rounded-full bg-black border border-black text-white shadow-md flex items-center justify-center hover:bg-[#DF2026] hover:border-[#DF2026] transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.55v-2.16c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.95 10.95 0 0 1 5.76 0c2.19-1.49 3.15-1.18 3.15-1.18.63 1.58.24 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .3.21.66.8.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
            </svg>
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            tabIndex={menuOpen ? 0 : -1}
            aria-label="LinkedIn profile"
            className="w-11 h-11 rounded-full bg-white border border-black/15 text-black shadow-md flex items-center justify-center hover:bg-black hover:text-white transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S.02 4.88.02 3.5C.02 2.12 1.13 1 2.5 1s2.48 1.12 2.48 2.5ZM.5 8h4v14h-4V8Zm7.5 0h3.84v1.91h.05c.53-1.01 1.84-2.08 3.79-2.08 4.05 0 4.8 2.67 4.8 6.13V22h-4v-7.14c0-1.7-.03-3.89-2.37-3.89-2.37 0-2.73 1.85-2.73 3.77V22h-4V8Z" />
            </svg>
          </a>
          <a
            href={PROFILE.emailHref}
            tabIndex={menuOpen ? 0 : -1}
            onClick={closeMenu}
            aria-label="Email Niveditha B P"
            className="w-11 h-11 rounded-full bg-[#DF2026] text-white shadow-md flex items-center justify-center hover:bg-black transition-colors"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>
      </div>
    </>
  );
}
