import { useState } from 'react';
import { ArrowUpRight, FolderGit2, Layers, X } from 'lucide-react';
import { PROJECTS, type Project } from '../data/portfolio';

function CardPreview({ type }: { type: Project['previewType'] }) {
  if (type === 'snipurl') {
    return (
      <div className="overflow-hidden rounded-xl border border-[#111114]/15 bg-[#121318] p-3 text-white shadow-sm">
        <div className="mb-2.5 flex items-center justify-between border-b border-white/10 pb-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#FF5F56]" />
            <span className="h-2 w-2 rounded-full bg-[#FFBD2E]" />
            <span className="h-2 w-2 rounded-full bg-[#27C93F]" />
          </div>
          <span className="font-mono-code rounded bg-[#B8F228]/20 px-1.5 py-0.5 text-[10px] font-semibold text-[#B8F228]">
            302 · 38ms
          </span>
        </div>
        <div className="space-y-2 font-mono-code text-[11px]">
          <div className="flex items-center justify-between rounded-lg bg-white/5 px-2.5 py-1.5">
            <span className="text-zinc-300">snip.io/gh-siraz</span>
            <span className="text-[#B8F228]">→ 1,420 clicks</span>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-white/5 px-2.5 py-1.5">
            <span className="text-zinc-300">snip.io/v9K2mQ</span>
            <span className="text-[#7E89FF]">NanoID · PG</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 pt-0.5 text-center text-[10px]">
            <div className="rounded bg-[#3341FF]/30 py-1 text-[#B9C0FF]">UUID PK</div>
            <div className="rounded bg-white/10 py-1 text-zinc-200">Zod Valid</div>
            <div className="rounded bg-[#B8F228]/20 py-1 text-[#B8F228]">Dockerized</div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'spring') {
    return (
      <div className="overflow-hidden rounded-xl border border-[#111114]/15 bg-[#111216] p-3 text-white shadow-sm">
        <div className="mb-2.5 flex items-center justify-between border-b border-white/10 pb-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-zinc-500" />
            <span className="h-2 w-2 rounded-full bg-zinc-500" />
            <span className="h-2 w-2 rounded-full bg-zinc-500" />
          </div>
          <span className="font-mono-code text-[10px] text-[#B8F228]">Spring Boot 3 · JPA</span>
        </div>
        <div className="grid grid-cols-12 gap-2.5">
          <div className="col-span-5 space-y-1.5 rounded-lg bg-white p-2 text-[#111114]">
            <div className="h-2 w-3/4 rounded bg-[#111114]/80" />
            <div className="h-1.5 w-full rounded bg-[#B8F228]" />
            <div className="h-1.5 w-5/6 rounded bg-zinc-200" />
            <div className="h-1.5 w-4/5 rounded bg-[#B8F228]/70" />
            <div className="h-1.5 w-2/3 rounded bg-zinc-200" />
          </div>
          <div className="col-span-7 space-y-2 font-mono-code text-[10px]">
            <div className="rounded-md bg-[#1D202A] px-2 py-1.5 text-[#B8F228]">
              GET /api/v1/students
            </div>
            <div className="rounded-md bg-[#B8F228] px-2 py-1 font-semibold text-[#111114]">
              200 OK · PostgreSQL
            </div>
            <div className="rounded-md bg-[#1D202A] px-2 py-1.5 text-zinc-300">
              @Repository · @Service
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'buyora') {
    return (
      <div className="overflow-hidden rounded-xl border border-[#111114]/15 bg-white p-3 text-[#111114] shadow-sm">
        <div className="mb-2.5 flex items-center justify-between border-b border-zinc-200 pb-2">
          <span className="font-display text-xs font-extrabold tracking-tight">BUYORA.</span>
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-8 rounded-full bg-zinc-200" />
            <span className="rounded-full bg-[#3341FF] px-2 py-0.5 font-mono-code text-[9px] font-semibold text-white">
              Cart (2)
            </span>
          </div>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {[0, 1, 2, 3, 4, 5, 6, 7].map((slot) => (
            <div
              key={slot}
              className="relative flex h-10 items-end justify-end rounded-md bg-[#E4E7FF] p-1"
            >
              {(slot === 3 || slot === 6) && (
                <span className="h-2 w-2 rounded-sm bg-[#3341FF]" />
              )}
              {slot === 1 && <span className="h-2 w-2 rounded-sm bg-[#FF6B35]" />}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'bank') {
    return (
      <div className="overflow-hidden rounded-xl border border-[#111114]/15 bg-[#121318] p-3 font-mono-code text-[11px] text-zinc-200">
        <div className="mb-1.5 text-[#B8F228]">class BankLedgerCore &#123;</div>
        <div className="pl-3 text-zinc-400">AccountPool · O(1) lookup</div>
        <div className="pl-3 text-zinc-300">Memory-tuned Java modules</div>
        <div className="text-[#B8F228]">&#125;</div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-[#111114]/15 bg-[#121318] p-3 font-mono-code text-[11px] text-zinc-200">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-[#FF6B35]">
          <span className="h-2 w-2 rounded-full bg-[#FF6B35] animate-pulse-dot" />
          REC · 60 FPS
        </span>
        <span className="text-zinc-400">MediaRecorder API</span>
      </div>
      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
        <div className="h-full w-2/3 rounded-full bg-[#B8F228]" />
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showAll, setShowAll] = useState(false);

  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const extraProjects = PROJECTS.filter((p) => !p.featured);
  const visibleProjects = showAll ? PROJECTS : featuredProjects;

  return (
    <section id="projects" className="py-12 sm:py-16">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        {/* Top 3 Featured Colored Bento Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => {
            const isLavender = project.theme === 'lavender';
            return (
              <article
                key={project.id}
                className={`group flex flex-col justify-between rounded-[26px] border p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg sm:p-6 ${
                  isLavender
                    ? 'border-[var(--card-lavender-border)] bg-[var(--card-lavender)]'
                    : 'border-[var(--card-lime-border)] bg-[var(--card-lime)]'
                }`}
              >
                <div>
                  {/* Card Header Meta */}
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <span className="font-mono-code text-[11px] font-semibold tracking-wider text-[var(--ink-secondary)] uppercase">
                      {project.index} / {project.category}
                    </span>
                    <span
                      className={`rounded-md px-2.5 py-0.5 font-mono-code text-[11px] font-semibold ${
                        project.status === 'Live'
                          ? 'bg-[#B8F228] text-[#111114]'
                          : 'bg-[#111114] text-white dark:bg-white dark:text-[#111114]'
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>

                  {/* Embedded UI Preview */}
                  <div className="mb-5 transition-transform duration-200 group-hover:scale-[1.015]">
                    <CardPreview type={project.previewType} />
                  </div>

                  {/* Title & Description */}
                  <h2 className="font-display text-2xl font-extrabold tracking-tight text-[var(--ink-primary)]">
                    {project.title}
                  </h2>
                  <p className="mt-2.5 font-mono-code text-[13px] leading-relaxed text-[var(--ink-secondary)]">
                    {project.description}
                  </p>

                  {/* Tech Pills */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[var(--ink-primary)]/25 bg-white/40 px-2.5 py-0.5 text-[11px] font-medium text-[var(--ink-primary)] dark:bg-black/25"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Footer Links */}
                <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-[var(--ink-primary)]/10 pt-4 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className={`inline-flex cursor-pointer items-center gap-1 underline underline-offset-4 transition-opacity hover:opacity-75 ${
                      isLavender
                        ? 'text-[#3341FF] dark:text-[#9CA6FF]'
                        : 'text-[#111114] dark:text-[#B8F228]'
                    }`}
                  >
                    View case study
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1 underline underline-offset-4 transition-opacity hover:opacity-75 ${
                      isLavender
                        ? 'text-[#3341FF] dark:text-[#9CA6FF]'
                        : 'text-[#111114] dark:text-[#B8F228]'
                    }`}
                  >
                    GitHub
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1 underline underline-offset-4 transition-opacity hover:opacity-75 ${
                        isLavender
                          ? 'text-[#3341FF] dark:text-[#9CA6FF]'
                          : 'text-[#111114] dark:text-[#B8F228]'
                      }`}
                    >
                      Live Demo
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* More Experiments Strip */}
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono-code text-xs">
          <span className="font-semibold tracking-wider text-[var(--ink-primary)] uppercase">
            MORE EXPERIMENTS →
          </span>
          {extraProjects.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setSelectedProject(project)}
              className="cursor-pointer text-[var(--ink-muted)] transition-colors hover:text-[#3341FF] hover:underline"
            >
              {project.title}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex cursor-pointer items-center gap-1 font-semibold text-[var(--ink-primary)] transition-colors hover:text-[#3341FF]"
          >
            {showAll ? 'Show featured 3' : 'See all 5 projects'}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Interactive Case Study Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close case study"
              className="absolute top-5 right-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-card-subtle)]"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="font-mono-code text-xs font-semibold tracking-wider text-[#3341FF] uppercase">
              {selectedProject.index} · {selectedProject.category}
            </span>
            <h3
              id="case-study-title"
              className="mt-1.5 font-display text-3xl font-extrabold text-[var(--ink-primary)]"
            >
              {selectedProject.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-[var(--ink-muted)]">
              {selectedProject.tagline}
            </p>

            {/* Key Metrics Grid */}
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {selectedProject.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card-subtle)] p-3"
                >
                  <div className="font-mono-code text-[10px] tracking-wider text-[var(--ink-muted)] uppercase">
                    {metric.label}
                  </div>
                  <div className="mt-1 text-xs font-bold text-[var(--ink-primary)]">
                    {metric.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Architecture Flow if available */}
            {selectedProject.architectureFlow && (
              <div className="mt-6">
                <div className="mb-2.5 flex items-center gap-1.5 font-mono-code text-xs font-semibold tracking-wider text-[var(--ink-muted)] uppercase">
                  <Layers className="h-3.5 w-3.5 text-[#3341FF]" />
                  Request &amp; Data Flow
                </div>
                <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[#121318] p-4 font-mono-code text-xs text-white">
                  {selectedProject.architectureFlow.map((step, i) => (
                    <div key={step} className="flex items-center gap-2">
                      <span className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 text-[11px]">
                        {step}
                      </span>
                      {i < selectedProject.architectureFlow!.length - 1 && (
                        <span className="text-[#B8F228]">→</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Engineering Highlights */}
            <div className="mt-6">
              <h4 className="font-mono-code text-xs font-semibold tracking-wider text-[var(--ink-muted)] uppercase">
                Engineering Highlights
              </h4>
              <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {selectedProject.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3341FF]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div className="mt-5 flex flex-wrap gap-1.5">
              {selectedProject.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card-subtle)] px-3 py-1 font-mono-code text-xs text-[var(--ink-primary)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-5">
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#3341FF] px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
                >
                  Open Live Demo
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-5 py-2.5 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:bg-[var(--ink-primary)] hover:text-[var(--bg-page)]"
              >
                <FolderGit2 className="h-4 w-4" />
                View Source on GitHub
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
