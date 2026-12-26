import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Clock,
  Cloud,
  FileText,
  Lock,
  Sparkles,
  X,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';

function CloudNotesPreview() {
  return (
    <div className="rounded-xl bg-[#0B0B0C] border border-white/12 p-4 text-white h-full flex flex-col justify-between overflow-hidden shadow-[inset_0_2px_18px_rgba(0,0,0,0.45)]">
      <div className="flex items-center justify-between text-[11px] text-white/60 border-b border-white/10 pb-2.5">
        <span className="inline-flex items-center gap-1.5 text-white/90 font-bold">
          <Cloud className="w-3.5 h-3.5 text-[#DF2026]" />
          CloudNotes Vault
        </span>
        <span className="tabular-nums font-semibold">S3 · DynamoDB · Lambda</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-3">
        <div className="rounded-lg bg-white/[0.05] border border-white/10 p-2.5 shadow-sm">
          <div className="flex items-center gap-1.5 text-[11px] text-white/85 font-bold">
            <FileText className="w-3 h-3 text-[#F4C430]" />
            OS_Module3.pdf
          </div>
          <p className="mt-1 text-[10px] text-white/55">
            Auto-tagged via Lambda
          </p>
        </div>
        <div className="rounded-lg bg-white/[0.05] border border-white/10 p-2.5 shadow-sm">
          <div className="flex items-center gap-1.5 text-[11px] text-white/85 font-bold">
            <FileText className="w-3 h-3 text-[#F4C430]" />
            DBMS_Normalization.pdf
          </div>
          <p className="mt-1 text-[10px] text-white/55">
            Metadata synced · IAM
          </p>
        </div>
      </div>

      <div className="rounded-lg bg-[#DF2026]/16 border border-[#DF2026]/40 p-3">
        <p className="inline-flex items-center gap-1.5 text-[10px] text-[#ff9a9c] font-bold mb-1">
          <Sparkles className="w-3 h-3" />
          Ollama Study Assistant
        </p>
        <p className="text-[11px] leading-snug text-white/90">
          &ldquo;Summarize the key difference between 3NF and BCNF from my uploaded notes.&rdquo;
        </p>
      </div>
    </div>
  );
}

function LearnQuizPreview() {
  return (
    <div className="rounded-xl bg-[#141414] border border-black/25 p-4 text-white h-full flex flex-col justify-between overflow-hidden shadow-[0_10px_28px_rgba(0,0,0,0.22)]">
      <div className="flex items-center justify-between text-[11px] text-white/65 border-b border-white/10 pb-2.5">
        <span className="inline-flex items-center gap-1.5 text-white/95 font-bold">
          <Lock className="w-3.5 h-3.5 text-[#F4C430]" />
          LearnQuiz LMS
        </span>
        <span className="inline-flex items-center gap-1 text-[#F4C430] font-bold tabular-nums">
          <Clock className="w-3 h-3" />
          14:32 left
        </span>
      </div>

      <div className="my-3 space-y-2.5">
        <div>
          <div className="flex justify-between text-[11px] text-white/80 font-semibold mb-1">
            <span>Course progress · Node &amp; Express</span>
            <span className="tabular-nums text-[#F4C430]">82%</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-white/15 overflow-hidden">
            <div className="w-[82%] h-full rounded-full bg-[#F4C430]" />
          </div>
        </div>

        <div className="rounded-lg bg-white/[0.06] border border-white/10 p-2.5 flex items-center justify-between">
          <div>
            <p className="text-[11px] font-bold text-white">
              Timed Assessment · JWT Auth
            </p>
            <p className="text-[10px] text-white/55">
              Auto-submit · Server validated
            </p>
          </div>
          <span className="text-[13px] font-heading text-[#F4C430] tabular-nums">
            9/10
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between text-[10px] font-semibold text-white/58 border-t border-white/10 pt-2">
        <span>MongoDB Atlas · Mongoose</span>
        <span>bcrypt protected</span>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const { ref, visible } = useScrollReveal<HTMLDivElement>(0.08);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [focusedIndex, setFocusedIndex] = useState(0);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    if (selectedProject) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="relative w-full pt-20 sm:pt-28 pb-24 sm:pb-32 overflow-hidden"
    >
      <div ref={ref} className="max-w-[1160px] mx-auto px-5 sm:px-8 md:px-10">
        {/* Bold centered PROJECTS header (subtitle removed) */}
        <div
          className={`text-center mb-14 sm:mb-16 reveal ${
            visible ? 'is-visible' : ''
          }`}
        >
          <h2
            className={`curtain-reveal font-heading text-[48px] sm:text-[64px] md:text-[78px] leading-none tracking-[-0.03em] text-[#DF2026] uppercase display-depth-red ${
              visible ? 'is-visible' : ''
            }`}
          >
            PROJECTS
          </h2>
        </div>

        {/* Stacked Folder-Tab Project Deck */}
        <div
          className={`relative max-w-[940px] mx-auto space-y-6 sm:space-y-0 reveal reveal-delay-1 ${
            visible ? 'is-visible' : ''
          }`}
        >
          {PROJECTS.map((project, index) => {
            const isDark = project.theme === 'dark';
            const isFocused = focusedIndex === index;

            return (
              <div
                key={project.id}
                onMouseEnter={() => setFocusedIndex(index)}
                className={`relative transition-all duration-300 ${
                  index === 1 ? 'sm:-mt-6' : ''
                } ${isFocused ? 'z-20 sm:-translate-y-2' : 'z-10'}`}
              >
                {/* Folder tab ear */}
                <button
                  type="button"
                  onClick={() => setFocusedIndex(index)}
                  className={`folder-tab-clip px-6 sm:px-8 pt-2.5 pb-2 text-[11px] sm:text-[12px] font-heading tracking-[0.06em] cursor-pointer transition-colors ${
                    index === 1 ? 'sm:ml-36' : 'sm:ml-6'
                  } ${
                    isDark
                      ? 'bg-[#171719] text-white'
                      : 'bg-[#F4C430] text-black'
                  }`}
                >
                  {project.number}
                </button>

                {/* Folder Card Body */}
                <article
                  className={`rounded-b-2xl rounded-tr-2xl border p-6 sm:p-8 md:p-9 transition-shadow duration-300 ${
                    isDark
                      ? 'bg-gradient-to-br from-[#1d1d20] to-[#121214] text-white border-white/10 shadow-[0_28px_65px_rgba(0,0,0,0.28)]'
                      : 'bg-gradient-to-br from-[#F7CD44] to-[#EBB71E] text-black border-black/10 shadow-[0_28px_65px_rgba(0,0,0,0.2)]'
                  }`}
                >
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center">
                    <div className="md:col-span-6 flex flex-col justify-between">
                      <div>
                        <p
                          className={`text-[12px] tabular-nums font-bold mb-2 ${
                            isDark ? 'text-[#F4C430]' : 'text-black/75'
                          }`}
                        >
                          {project.period}
                        </p>
                        <h3 className="font-heading text-[32px] sm:text-[40px] leading-[1.05] tracking-[-0.025em]">
                          {project.title}
                        </h3>
                        <p
                          className={`mt-2 text-[14px] sm:text-[15px] font-bold ${
                            isDark ? 'text-white/88' : 'text-black/88'
                          }`}
                        >
                          {project.subtitle}
                        </p>
                        <p
                          className={`mt-3 text-[13px] sm:text-[14px] leading-[1.6] font-medium ${
                            isDark ? 'text-white/72' : 'text-black/78'
                          }`}
                        >
                          {project.summary}
                        </p>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-[13px] font-bold shadow-md hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-200 cursor-pointer ${
                            isDark
                              ? 'bg-white text-black hover:bg-[#DF2026] hover:text-white'
                              : 'bg-black text-white hover:bg-[#DF2026]'
                          }`}
                        >
                          <span>View details</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>

                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-[13px] font-bold border hover:-translate-y-0.5 transition-all duration-200 ${
                            isDark
                              ? 'border-white/30 text-white hover:bg-white hover:text-black'
                              : 'border-black/35 text-black hover:bg-black hover:text-white'
                          }`}
                        >
                          <span>GitHub</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>

                    <div className="md:col-span-6 h-full">
                      {project.id === 'cloudnotes' ? (
                        <CloudNotesPreview />
                      ) : (
                        <LearnQuizPreview />
                      )}
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div
            className="modal-panel relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#141416] border border-white/15 p-6 sm:p-8 text-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="absolute top-5 right-5 w-9 h-9 rounded-full border border-white/20 text-white flex items-center justify-center hover:bg-white hover:text-black transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <p className="text-[12px] tracking-[0.08em] text-[#DF2026] font-heading mb-1">
              {selectedProject.number} · {selectedProject.period}
            </p>
            <h3
              id="project-modal-title"
              className="font-heading text-[28px] sm:text-[36px] leading-tight pr-10"
            >
              {selectedProject.title}
            </h3>
            <p className="text-[15px] font-semibold text-white/80 mt-1">
              {selectedProject.subtitle}
            </p>

            <ul className="mt-6 space-y-3 text-[14px] sm:text-[15px] leading-[1.65] text-white/85">
              {selectedProject.bullets.map((bullet) => (
                <li key={bullet} className="pl-4 relative">
                  <span
                    className="absolute left-0 top-[0.65em] w-1.5 h-1.5 rounded-full bg-[#DF2026]"
                    aria-hidden="true"
                  />
                  {bullet}
                </li>
              ))}
            </ul>

            <div className="mt-6 pt-5 border-t border-white/12">
              <p className="text-[12px] font-semibold text-white/55 mb-2.5">
                Technologies &amp; Tools Used
              </p>
              <div className="flex flex-wrap gap-2">
                {selectedProject.tech.map((tech) => (
                  <span
                    key={tech}
                    className="text-[12px] font-semibold px-2.5 py-1 rounded-lg bg-white/10 text-white/95 border border-white/10"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#DF2026] text-white text-[14px] font-bold hover:bg-white hover:text-black transition-colors"
              >
                <span>Open on GitHub</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="px-5 py-2.5 rounded-full border border-white/25 text-white text-[14px] font-bold hover:bg-white/10 transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
