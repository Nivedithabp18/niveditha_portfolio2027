import { Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="relative w-full bg-[#0A0A0A] text-white py-14 sm:py-16 px-5 sm:px-8 overflow-hidden">
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[560px] h-[180px] bg-[#DF2026]/14 blur-[90px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto flex flex-col items-center text-center">
        {/* Clean circular contact/social icons (phone removed) */}
        <div className="flex items-center gap-3.5 mb-6">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="w-11 h-11 rounded-full bg-white text-black shadow-[0_10px_24px_rgba(0,0,0,0.45)] flex items-center justify-center hover:bg-[#DF2026] hover:text-white hover:-translate-y-1 transition-all duration-200"
          >
            <svg
              width="18"
              height="18"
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
            aria-label="LinkedIn"
            className="w-11 h-11 rounded-full bg-white text-black shadow-[0_10px_24px_rgba(0,0,0,0.45)] flex items-center justify-center hover:bg-[#DF2026] hover:text-white hover:-translate-y-1 transition-all duration-200"
          >
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S.02 4.88.02 3.5C.02 2.12 1.13 1 2.5 1s2.48 1.12 2.48 2.5ZM.5 8h4v14h-4V8Zm7.5 0h3.84v1.91h.05c.53-1.01 1.84-2.08 3.79-2.08 4.05 0 4.8 2.67 4.8 6.13V22h-4v-7.14c0-1.7-.03-3.89-2.37-3.89-2.37 0-2.73 1.85-2.73 3.77V22h-4V8Z" />
            </svg>
          </a>
          <a
            href={PROFILE.emailHref}
            aria-label="Email"
            className="w-11 h-11 rounded-full bg-white text-black shadow-[0_10px_24px_rgba(0,0,0,0.45)] flex items-center justify-center hover:bg-[#DF2026] hover:text-white hover:-translate-y-1 transition-all duration-200"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>

        <div className="space-y-1.5 text-[14px] text-white/80 font-medium">
          <p>
            <a
              href={PROFILE.emailHref}
              className="hover:text-[#DF2026] transition-colors"
            >
              {PROFILE.email}
            </a>
          </p>
          <p className="text-white/55">{PROFILE.location}, Kerala</p>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 w-full max-w-md flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-[12px] text-white/45">
          <span>© 2026 {PROFILE.fullName}</span>
          <span className="hidden sm:inline" aria-hidden="true">
            ·
          </span>
          <a
            href="#top"
            className="hover:text-white transition-colors"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
