import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const SCRUB_SENSITIVITY = 0.8;
const VIDEO_W = 848;
const VIDEO_H = 480;

/**
 * Keys out the bright neutral crumpled-paper background from the central
 * girl silhouette using row-wise edge detection with soft feathering so
 * eyes, skin highlights, and cream collar remain 100% opaque while the giant
 * NIVEDITHA headline cleanly shows behind her head and hair in real time.
 */
function renderKeyedForeground(
  video: HTMLVideoElement,
  canvas: HTMLCanvasElement,
  scratchCanvas: HTMLCanvasElement
) {
  const sCtx = scratchCanvas.getContext('2d', { willReadFrequently: true });
  const outCtx = canvas.getContext('2d');
  if (!sCtx || !outCtx) return;

  sCtx.drawImage(video, 0, 0, VIDEO_W, VIDEO_H);
  const frame = sCtx.getImageData(0, 0, VIDEO_W, VIDEO_H);
  const data = frame.data;

  const scanLeft = 240;
  const scanRight = 610;
  const topCutoff = 148;
  const feather = 4;

  for (let y = 0; y < VIDEO_H; y++) {
    const rowOffset = y * VIDEO_W * 4;

    if (y < topCutoff) {
      for (let x = 0; x < VIDEO_W; x++) {
        data[rowOffset + x * 4 + 3] = 0;
      }
      continue;
    }

    let leftEdge = -1;
    let rightEdge = -1;

    for (let x = scanLeft; x < scanRight; x++) {
      const idx = rowOffset + x * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      const lum = (r * 299 + g * 587 + b * 114) / 1000;
      const maxC = r > g ? (r > b ? r : b) : g > b ? g : b;
      const minC = r < g ? (r < b ? r : b) : g < b ? g : b;
      const sat = maxC - minC;

      if (lum < 176 || sat > 22) {
        if (leftEdge === -1) leftEdge = x;
        rightEdge = x;
      }
    }

    if (leftEdge === -1) {
      for (let x = 0; x < VIDEO_W; x++) {
        data[rowOffset + x * 4 + 3] = 0;
      }
      continue;
    }

    for (let x = 0; x < VIDEO_W; x++) {
      const alphaIdx = rowOffset + x * 4 + 3;
      if (x < leftEdge - feather || x > rightEdge + feather) {
        data[alphaIdx] = 0;
      } else if (x < leftEdge) {
        const t = (x - (leftEdge - feather)) / feather;
        data[alphaIdx] = Math.round(255 * t * t);
      } else if (x > rightEdge) {
        const t = (rightEdge + feather - x) / feather;
        data[alphaIdx] = Math.round(255 * t * t);
      } else {
        data[alphaIdx] = 255;
      }
    }
  }

  outCtx.putImageData(frame, 0, 0);
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const mediaWrapRef = useRef<HTMLDivElement | null>(null);
  const textLayerRef = useRef<HTMLDivElement | null>(null);
  const arrowRef = useRef<HTMLAnchorElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const scratchCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const prevXRef = useRef<number | null>(null);
  const targetTimeRef = useRef(0);
  const isSeekingRef = useRef(false);
  const copyFeedbackTimerRef = useRef<number | null>(null);
  const [copied, setCopied] = useState(false);

  const drawForeground = useCallback(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas || video.readyState < 2) return;

    if (!scratchCanvasRef.current) {
      const sc = document.createElement('canvas');
      sc.width = VIDEO_W;
      sc.height = VIDEO_H;
      scratchCanvasRef.current = sc;
    }

    renderKeyedForeground(video, canvas, scratchCanvasRef.current);
  }, []);

  // Optical fade-out on scroll
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    let rafId = 0;
    const update = () => {
      const section = sectionRef.current;
      const media = mediaWrapRef.current;
      const textLayer = textLayerRef.current;
      if (!section) return;

      const scrollY = window.scrollY;
      const h = section.offsetHeight || 1;
      const progress = Math.max(0, Math.min(1, scrollY / h));

      const fade = Math.max(0.25, 1 - progress * 0.75).toFixed(3);
      if (media) media.style.opacity = fade;
      if (canvasRef.current) canvasRef.current.style.opacity = fade;

      if (textLayer) {
        const blurPx = (progress * 8).toFixed(1);
        textLayer.style.filter = progress > 0.04 ? `blur(${blurPx}px)` : 'none';
        textLayer.style.opacity = Math.max(0, 1 - progress * 1.35).toFixed(3);
      }

      if (arrowRef.current) {
        const arrowOpacity = Math.max(0, 1 - scrollY / 90);
        arrowRef.current.style.opacity = arrowOpacity.toFixed(3);
        arrowRef.current.style.transform = `translate(-50%, ${((1 - arrowOpacity) * 10).toFixed(1)}px)`;
        arrowRef.current.style.pointerEvents = arrowOpacity < 0.05 ? 'none' : 'auto';
      }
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

  useEffect(() => {
    return () => {
      if (copyFeedbackTimerRef.current !== null) {
        window.clearTimeout(copyFeedbackTimerRef.current);
      }
    };
  }, []);

  const performSeek = useCallback(() => {
    const video = videoRef.current;
    if (!video || !Number.isFinite(video.duration) || video.duration <= 0) {
      return;
    }

    const nextTime = Math.max(0, Math.min(video.duration, targetTimeRef.current));
    if (isSeekingRef.current || Math.abs(video.currentTime - nextTime) < 0.001) {
      return;
    }

    isSeekingRef.current = true;
    video.currentTime = nextTime;
  }, []);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const video = videoRef.current;
      if (!video) return;

      if (prevXRef.current === null) {
        prevXRef.current = event.clientX;
        return;
      }

      const delta = event.clientX - prevXRef.current;
      prevXRef.current = event.clientX;

      if (
        !Number.isFinite(video.duration) ||
        video.duration <= 0 ||
        window.innerWidth === 0
      ) {
        return;
      }

      const timeOffset =
        (delta / window.innerWidth) * SCRUB_SENSITIVITY * video.duration;
      targetTimeRef.current = Math.max(
        0,
        Math.min(video.duration, targetTimeRef.current + timeOffset)
      );

      performSeek();
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [performSeek]);

  const handleVideoLoadedMetadata = () => {
    const video = videoRef.current;
    if (video) {
      targetTimeRef.current = video.currentTime || 0;
    }
    drawForeground();
  };

  const handleVideoLoadedData = () => {
    drawForeground();
  };

  const handleVideoSeeked = () => {
    isSeekingRef.current = false;
    drawForeground();
    const video = videoRef.current;
    if (video && Math.abs(video.currentTime - targetTimeRef.current) > 0.005) {
      performSeek();
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE.email;
      textarea.setAttribute('readonly', '');
      textarea.className = 'fixed -top-full -left-full opacity-0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setCopied(true);
    if (copyFeedbackTimerRef.current !== null) {
      window.clearTimeout(copyFeedbackTimerRef.current);
    }
    copyFeedbackTimerRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 1800);
  };

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative h-[100svh] min-h-[600px] max-h-[1080px] w-full overflow-hidden bg-[#f8f8f6]"
    >
      {/* LAYER 0: Full-bleed mouse-scrubbed background video */}
      <div
        ref={mediaWrapRef}
        className="absolute inset-0 z-0 pointer-events-none"
      >
        <video
          ref={videoRef}
          src={PROFILE.videoUrl}
          muted
          playsInline
          preload="auto"
          onLoadedMetadata={handleVideoLoadedMetadata}
          onLoadedData={handleVideoLoadedData}
          onSeeked={handleVideoSeeked}
          className="absolute inset-x-0 top-[calc(-2%-10px)] md:top-[-5%] h-[104%] md:h-[110%] w-full object-cover object-[50%_38%] md:object-[50%_58%]"
          aria-hidden="true"
        />
      </div>

      {/* LAYER 1: Giant wide geometric NIVEDITHA behind the girl's head (no "Hey, I'm") */}
      <div
        ref={textLayerRef}
        className="relative z-[1] h-full w-full max-w-[1440px] mx-auto px-4 sm:px-8 md:px-10 flex flex-col justify-start pt-[14vh] sm:pt-[15vh] md:pt-[14vh] lg:pt-[15vh] pointer-events-none will-change-[opacity,filter]"
      >
        <h1 className="hero-enter-2 font-hero-display font-black tracking-[-0.025em] leading-[0.82] text-black select-none w-full">
          <span className="block text-[13.6vw] sm:text-[13.2vw] md:text-[12.9vw] lg:text-[min(12.8vw,202px)] whitespace-nowrap">
            {PROFILE.firstName}
          </span>
        </h1>
      </div>

      {/* LAYER 2: Real-time alpha-keyed girl foreground sitting ON TOP of NIVEDITHA */}
      <canvas
        ref={canvasRef}
        width={VIDEO_W}
        height={VIDEO_H}
        aria-hidden="true"
        className="absolute inset-x-0 top-[calc(-2%-10px)] md:top-[-5%] z-[2] h-[104%] md:h-[110%] w-full object-cover object-[50%_38%] md:object-[50%_58%] pointer-events-none"
      />

      {/* Soft white mist dissolve along the bottom edge */}
      <div
        className="absolute bottom-0 left-0 right-0 z-[3] h-[22vh] md:h-[14vh] bg-gradient-to-t from-[#f8f8f6] via-[#f8f8f6]/85 md:via-[#f8f8f6]/65 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* LAYER 3: BP. right under NIVEDITHA on all viewports; tagline + pill stay cleanly at bottom on mobile */}
      <div className="absolute inset-0 z-[4] pointer-events-none">
        <div className="h-full w-full max-w-[1440px] mx-auto px-4 sm:px-8 md:px-10 flex flex-col justify-start pb-9 pt-[calc(14vh+11.8vw)] sm:pt-[calc(15vh+11.4vw)] md:pb-0 md:pt-[calc(14vh+11.2vw)] lg:pt-[calc(15vh+min(11.1vw,176px))]">
          <div className="pointer-events-auto max-w-md flex-1 flex flex-col justify-between md:flex-initial md:block">
            <p className="hero-enter-2 font-hero-display font-black tracking-[-0.025em] leading-[0.88] text-[#DF2026] text-[15vw] sm:text-[13vw] md:text-[11.2vw] lg:text-[min(10.8vw,164px)] select-none md:mb-5">
              {PROFILE.lastName}
            </p>

            <div>
              <p className="hero-enter-3 text-[13.5px] sm:text-[15.5px] md:text-[17px] font-semibold leading-[1.48] text-black/88 max-w-[310px] sm:max-w-[360px] mb-6 md:mb-5">
                Computer Science and Engineering student
                <br />
                building backend and full-stack applications.
              </p>

              <div className="hero-enter-4">
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={
                  copied
                    ? 'Email address copied to clipboard'
                    : `Copy email address ${PROFILE.email}`
                }
                className="inline-flex items-center justify-center gap-2.5 text-black bg-white/85 backdrop-blur-md border border-black rounded-full text-[12px] sm:text-[13.5px] font-bold px-4 sm:px-5 py-2 whitespace-nowrap shadow-[0_6px_18px_rgba(0,0,0,0.06)] hover:bg-black hover:text-white hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-200 cursor-pointer"
              >
                <span>
                  Reach me:{' '}
                  <span className="underline underline-offset-2">
                    {PROFILE.email}
                  </span>
                </span>
                {copied ? (
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 12 12"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                    className="shrink-0"
                  >
                    <path
                      d="M2 6.2L4.7 9L10 3"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : (
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                    className="shrink-0"
                  >
                    <circle
                      cx="8"
                      cy="8"
                      r="6.2"
                      stroke="currentColor"
                      strokeWidth="1.2"
                    />
                    <path
                      d="M5.6 8h4.8m0 0L8.6 6.2M10.4 8 8.6 9.8"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Minimal centered downward scroll arrow matching reference (hides on scroll) */}
      <a
        ref={arrowRef}
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-1.5 md:bottom-5 left-1/2 -translate-x-1/2 z-[5] w-7 h-7 md:w-9 md:h-9 flex items-center justify-center text-black/80 hover:text-[#DF2026] transition-colors duration-200 will-change-[opacity,transform]"
      >
        <ArrowDown className="w-5 h-5 scroll-bob" />
      </a>
    </section>
  );
}
