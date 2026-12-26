import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Maximize2,
  Pause,
  Play,
  X,
} from 'lucide-react';
import {
  CERTIFICATE_IMAGES,
  DRIVE_FOLDER_URL,
  type CertificateImageItem,
} from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function CertificatesSection() {
  const { ref, visible } = useScrollReveal<HTMLDivElement>(0.1);
  const [paused, setPaused] = useState(false);
  const [selectedCert, setSelectedCert] =
    useState<CertificateImageItem | null>(null);

  // Duplicate list for seamless infinite left-to-right loop
  const loopedCerts = [...CERTIFICATE_IMAGES, ...CERTIFICATE_IMAGES];

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedCert(null);
      }
    };
    if (selectedCert) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedCert]);

  const handleTogglePause = () => {
    setPaused((prev) => !prev);
  };

  const handleCardClick = (cert: CertificateImageItem) => {
    if (!paused) {
      setPaused(true);
    } else {
      setSelectedCert(cert);
    }
  };

  return (
    <section
      id="certificates"
      className="relative w-full py-20 sm:py-28 overflow-hidden"
    >
      <div
        ref={ref}
        className="max-w-[1200px] mx-auto px-5 sm:px-8 md:px-10 mb-10 sm:mb-12"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
          <div>
            <h2
              className={`curtain-reveal font-heading text-[34px] sm:text-[46px] md:text-[54px] leading-[1.03] tracking-[-0.025em] text-black uppercase display-depth ${
                visible ? 'is-visible' : ''
              }`}
            >
              CERTIFICATES{' '}
              <span className="text-[#DF2026] display-depth-red">
                &amp; CREDENTIALS
              </span>
            </h2>
            <p
              className={`reveal reveal-delay-1 mt-3 text-[14px] sm:text-[15px] font-semibold text-black/68 max-w-xl ${
                visible ? 'is-visible' : ''
              }`}
            >
              Verified credentials from IBM, Certiport, AICTE EduSkills, Infosys
              Springboard, GenZ EducateWing, and hackathons. Click any
              certificate to pause; click again to view full size.
            </p>
          </div>

          <div
            className={`reveal reveal-delay-2 flex flex-wrap items-center gap-2.5 shrink-0 ${
              visible ? 'is-visible' : ''
            }`}
          >
            <button
              type="button"
              onClick={handleTogglePause}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[13px] font-bold border shadow-[0_8px_22px_rgba(0,0,0,0.12)] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.97] cursor-pointer ${
                paused
                  ? 'bg-[#DF2026] text-white border-[#DF2026] hover:bg-black hover:border-black'
                  : 'bg-black text-white border-black hover:bg-[#DF2026] hover:border-[#DF2026]'
              }`}
            >
              {paused ? (
                <>
                  <Play className="w-3.5 h-3.5" />
                  <span>Resume scroll</span>
                </>
              ) : (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  <span>Pause scroll</span>
                </>
              )}
            </button>

            <a
              href={DRIVE_FOLDER_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-[13px] font-bold border border-black/20 bg-white text-black shadow-[0_8px_22px_rgba(0,0,0,0.06)] hover:bg-black hover:text-white hover:-translate-y-0.5 transition-all duration-200"
            >
              <span>Drive folder</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Left-to-right continuously scrolling certificate track */}
      <div
        className="relative w-full cert-edge-fade py-4 select-none"
        aria-label="Scrolling certificates gallery"
      >
        <div
          className={`cert-marquee-track gap-6 px-3 ${
            paused ? 'is-paused' : ''
          }`}
        >
          {loopedCerts.map((cert, index) => (
            <article
              key={`${cert.id}-${index}`}
              onClick={() => handleCardClick(cert)}
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  handleCardClick(cert);
                }
              }}
              aria-label={
                paused
                  ? `View ${cert.title} full size`
                  : `Pause carousel on ${cert.title}`
              }
              className="group relative w-[275px] sm:w-[325px] md:w-[365px] shrink-0 rounded-2xl bg-white border border-black/8 shadow-[0_16px_38px_rgba(0,0,0,0.1)] overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-2.5 hover:shadow-[0_26px_54px_rgba(0,0,0,0.16)] hover:border-[#DF2026]/55"
            >
              <div className="relative aspect-[4/3] w-full bg-[#f4f4f2] p-3 flex items-center justify-center overflow-hidden">
                <img
                  src={cert.src}
                  alt={`${cert.title} certificate issued by ${cert.issuer}`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.04]"
                />

                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    setPaused(true);
                    setSelectedCert(cert);
                  }}
                  aria-label={`Inspect ${cert.title}`}
                  className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-black/80 text-white shadow-md flex items-center justify-center opacity-0 group-hover:opacity-100 focus:opacity-100 transition-all duration-200 hover:bg-[#DF2026] cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="px-4 py-3.5 bg-white border-t border-black/6">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-heading text-[14px] sm:text-[15px] text-black truncate">
                    {cert.title}
                  </h3>
                  <span className="text-[11px] font-bold text-[#DF2026] tabular-nums shrink-0">
                    {cert.date}
                  </span>
                </div>
                <p className="text-[12px] font-semibold text-black/58 truncate mt-0.5">
                  {cert.issuer}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Full-size Certificate Lightbox */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedCert(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
        >
          <div
            className="modal-panel relative w-full max-w-4xl max-h-[92vh] overflow-hidden rounded-2xl bg-[#111111] border border-white/15 flex flex-col shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 border-b border-white/12 text-white">
              <div className="min-w-0">
                <h3
                  id="cert-modal-title"
                  className="font-heading text-[18px] sm:text-[22px] truncate"
                >
                  {selectedCert.title}
                </h3>
                <p className="text-[12px] sm:text-[13px] text-white/65 truncate mt-0.5">
                  {selectedCert.issuer} · {selectedCert.date}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
                className="w-9 h-9 rounded-full border border-white/20 text-white flex items-center justify-center hover:bg-white hover:text-black transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-auto bg-neutral-900 p-4 sm:p-6 flex items-center justify-center min-h-[260px]">
              <img
                src={selectedCert.src}
                alt={selectedCert.title}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[65vh] object-contain rounded-lg bg-white shadow-lg"
              />
            </div>

            <div className="px-5 sm:px-6 py-3.5 border-t border-white/12 flex flex-wrap items-center justify-between gap-3">
              <a
                href={selectedCert.driveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#DF2026] text-white text-[13px] font-bold hover:bg-white hover:text-black transition-colors"
              >
                <span>Open original on Drive</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <button
                type="button"
                onClick={() => {
                  setSelectedCert(null);
                  setPaused(false);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/25 text-white text-[13px] font-bold hover:bg-white/10 transition-colors cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" />
                <span>Close &amp; resume</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
