import { ArrowDown, ArrowRight, ArrowUpRight, CheckCircle2, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface HeroProps {
  onOpenContact: () => void;
}

export function Hero({ onOpenContact }: HeroProps) {
  return (
    <section id="home" className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-24">
      <div className="mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
        {/* Left Column */}
        <div className="lg:col-span-7">
          {/* Handwritten Greeting */}
          <div className="mb-3 flex items-center gap-2">
            <svg
              width="32"
              height="24"
              viewBox="0 0 36 28"
              fill="none"
              className="text-[var(--ink-primary)]"
              aria-hidden="true"
            >
              <path
                d="M12 4C4 6 2 18 14 21C20 22 25 20 30 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M24 14L31 18L25 23"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="font-hand text-2xl font-bold tracking-wide text-[var(--ink-primary)] sm:text-3xl">
              Hello! <span aria-hidden="true">👋</span> I&apos;m
            </span>
          </div>

          {/* Stacked Hero Display Name with Floating Blue Crown */}
          <div className="relative inline-block">
            {/* Blue Crown Doodle */}
            <svg
              width="48"
              height="32"
              viewBox="0 0 54 36"
              fill="none"
              className="mb-1 ml-[54%] text-[#3341FF]"
              aria-hidden="true"
            >
              <path
                d="M6 28L4 10L17 20L27 5L37 20L50 10L48 28H6Z"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <h1 className="font-display text-[3.75rem] leading-[0.88] font-extrabold tracking-[-0.04em] text-[var(--ink-primary)] sm:text-[5.25rem] lg:text-[6rem]">
              <span className="block">{PROFILE.firstName}</span>
              <span className="block text-[#3341FF]">{PROFILE.handle}</span>
            </h1>

            {/* Hand-drawn Blue Double Underline */}
            <svg
              viewBox="0 0 280 22"
              fill="none"
              className="mt-1.5 ml-auto w-52 text-[#3341FF] sm:w-64"
              aria-hidden="true"
            >
              <path
                d="M4 11C75 6 190 4 276 8"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <path
                d="M28 18C98 13 188 12 252 15"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Tagline */}
          <p className="mt-6 font-display text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-[1.9rem]">
            Sharp frontends.{' '}
            <span className="relative inline-block pb-1">
              Full-stack systems.
              <svg
                viewBox="0 0 260 14"
                fill="none"
                preserveAspectRatio="none"
                className="absolute -bottom-1 left-0 h-3 w-full text-[#FF6B35]"
                aria-hidden="true"
              >
                <path
                  d="M2 9C72 4 185 4 258 9"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </p>

          {/* Summary Bio */}
          <p className="mt-5 max-w-xl font-mono-code text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-[15px]">
            I&apos;m <strong className="font-semibold text-[var(--ink-primary)]">Siraz Shaik</strong>, a{' '}
            <strong className="font-semibold text-[var(--ink-primary)]">
              Software Engineer
            </strong>{' '}
            forging{' '}
            <span className="font-medium text-[var(--ink-primary)]">Full-Stack</span>,{' '}
            <span className="font-medium text-[var(--ink-primary)]">Frontend</span> &amp;{' '}
            <span className="font-medium text-[var(--ink-primary)]">Backend</span> products — from
            responsive React &amp; Tailwind UIs to Java Spring Boot, Node.js, and PostgreSQL systems.
          </p>

          {/* Recruiter Quick-Signal Pills */}
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 font-mono-code text-xs font-medium text-[var(--ink-primary)]">
              <span className="h-2 w-2 rounded-full bg-[#65A30D] animate-pulse-dot" />
              Open to SDE · Full-Stack · Frontend · Backend
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card-subtle)] px-3 py-1 font-mono-code text-xs text-[var(--ink-secondary)]">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#3341FF]" />
              B.Tech CSE · 8.38 CGPA
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card-subtle)] px-3 py-1 font-mono-code text-xs text-[var(--ink-secondary)]">
              <Sparkles className="h-3.5 w-3.5 text-[#FF6B35]" />
              Ex-Backend Intern @ Talentrise
            </span>
          </div>

          {/* CTA Row */}
          <div className="mt-8 flex flex-wrap items-center gap-4 sm:gap-6">
            <a
              href="#engineering"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--ink-primary)] px-6 py-3.5 text-sm font-semibold text-[var(--bg-page)] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#3341FF] hover:text-white"
            >
              See what I built with SnipURL
              <ArrowDown className="h-4 w-4" />
            </a>

            <a
              href="#projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:text-[#3341FF]"
            >
              All projects
              <ArrowRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex cursor-pointer items-center gap-1 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:text-[#3341FF]"
            >
              Hire / Contact
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Right Column — Signature Arch Card */}
        <div className="relative mx-auto w-full max-w-[400px] lg:col-span-5 lg:mr-0">
          {/* Handwritten Corner Note */}
          <div className="font-hand mb-1 text-right text-xl leading-tight font-bold text-[var(--ink-primary)] sm:absolute sm:-top-4 sm:-right-4 sm:z-20 sm:rotate-6">
            Code.
            <br />
            Ship.
            <br />
            Scale.
          </div>

          {/* Acid Lime Circle Accent Bottom Right */}
          <div
            className="absolute -right-5 -bottom-4 z-0 h-28 w-28 rounded-full bg-[#B8F228]"
            aria-hidden="true"
          />

          {/* Coral Orange Arch Backdrop Frame */}
          <div className="relative z-10 rounded-t-[200px] rounded-b-[28px] bg-[#FF6B35] p-3.5 pb-3 pl-2.5 shadow-xl sm:p-4">
            {/* Inner Dark Charcoal Arch */}
            <div className="relative h-[420px] overflow-hidden rounded-t-[188px] rounded-b-[20px] border-2 border-white/85 bg-[#141519] text-white sm:h-[445px]">
              {/* Siraz Portrait Image */}
              <img
                src="/siraz-portrait.jpg"
                alt="Siraz Shaik — Software, Full-Stack & Frontend Engineer"
                className="h-full w-full object-cover object-top"
              />

              {/* Subtle Bottom Vignette so Badges & </> Pop */}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#111216]/85 via-[#111216]/35 to-transparent"
                aria-hidden="true"
              />

              {/* Lime Starburst Top Left */}
              <svg
                width="68"
                height="68"
                viewBox="0 0 80 80"
                fill="none"
                className="animate-spin-slow absolute top-14 left-6 z-20 text-[#B8F228] drop-shadow-md"
                aria-hidden="true"
              >
                <path
                  d="M40 6V74M6 40H74M16 16L64 64M64 16L16 64"
                  stroke="currentColor"
                  strokeWidth="11"
                  strokeLinecap="square"
                />
              </svg>

              {/* </> Glyph */}
              <div className="absolute bottom-5 left-1/2 z-20 -translate-x-1/2 font-mono-code text-base font-bold tracking-widest text-white drop-shadow">
                &lt;/&gt;
              </div>
            </div>
          </div>

          {/* Floating Retro Browser Window Badge */}
          <div className="animate-float-badge relative z-20 -mt-12 ml-auto w-[250px] rounded-xl border-2 border-[#111114] bg-white shadow-[5px_5px_0px_#111114] sm:-mr-6">
            <div className="flex items-center gap-1.5 rounded-t-[10px] bg-[#111114] px-3 py-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
              <span className="ml-auto font-mono-code text-[10px] text-zinc-400">status.exe</span>
            </div>
            <div className="px-3.5 py-2.5 font-hand text-xl leading-tight font-bold text-[#111114]">
              Currently building:
              <br />
              React UIs &amp; Spring APIs
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
