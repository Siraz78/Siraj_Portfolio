import { Award, Briefcase, Code2, GraduationCap, Monitor, Star } from 'lucide-react';
import { INTEREST_PILLS, PROFILE } from '../data/portfolio';

export function AboutSection() {
  return (
    <section id="about" className="border-t border-[var(--border-subtle)] py-16 sm:py-20">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        {/* Top 3-Column Editorial About Layout */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column */}
          <div className="lg:col-span-5 lg:border-r lg:border-[var(--border-subtle)] lg:pr-8">
            <div className="font-mono-code text-xs font-semibold tracking-widest text-[#3341FF] uppercase">
              A NOTE FROM MY BRAIN →
            </div>

            <h2 className="mt-3 font-display text-3xl leading-[1.08] font-extrabold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
              I get curious.
              <br />
              Then I start{' '}
              <span className="text-[#3341FF] underline decoration-[#3341FF] decoration-4 underline-offset-4">
                building.
              </span>
            </h2>

            <p className="mt-5 font-mono-code text-[13px] leading-relaxed text-[var(--ink-secondary)]">
              Sometimes that means designing fault-tolerant REST APIs in Spring Boot and Node.js.
              Sometimes it means tuning PostgreSQL indexes with Drizzle ORM for sub-50ms redirects,
              or crafting clean React interfaces that feel fast and effortless to use.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {['SOFTWARE ENGINEER', 'FULL STACK', 'FRONTEND & REACT'].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[var(--border-strong)] px-3.5 py-1 font-mono-code text-[11px] font-semibold tracking-wide text-[var(--ink-primary)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Middle Column — Role Highlights */}
          <div className="space-y-6 lg:col-span-5 lg:px-4">
            <div className="flex items-start gap-3.5">
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#3341FF]">
                <Code2 className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[var(--ink-primary)]">
                  Full-Stack &amp; Software Engineer
                </h3>
                <p className="mt-1 font-mono-code text-[13px] leading-relaxed text-[var(--ink-muted)]">
                  End-to-end systems across React, Node.js, Java Spring Boot, PostgreSQL,
                  Docker Compose &amp; AWS (EC2, S3).
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#3341FF]">
                <Monitor className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[var(--ink-primary)]">
                  Frontend Developer
                </h3>
                <p className="mt-1 font-mono-code text-[13px] leading-relaxed text-[var(--ink-muted)]">
                  Modular React 19, Vite, Tailwind CSS, Material UI, Bootstrap &amp; responsive
                  cross-browser interfaces built for speed.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#3341FF]">
                <Star className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[var(--ink-primary)]">
                  Backend &amp; API Engineer
                </h3>
                <p className="mt-1 font-mono-code text-[13px] leading-relaxed text-[var(--ink-muted)]">
                  Spring Boot, Hibernate, Express.js, Drizzle ORM, JWT Auth &amp; Zod validation —
                  backed by Talentrise internship &amp; 8.38 CGPA.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column — Handwritten Interests */}
          <div className="lg:col-span-2">
            <div className="font-hand text-xl leading-tight font-bold text-[var(--ink-primary)] -rotate-3">
              Just a few things
              <br />I care about ↓
            </div>

            <div className="mt-4 flex flex-wrap gap-2 lg:flex-col lg:items-start">
              {INTEREST_PILLS.map((pill) => (
                <span
                  key={pill.label}
                  className={`rounded-full border bg-[var(--bg-surface)] px-3.5 py-1 font-mono-code text-xs font-medium ${pill.border} ${pill.text}`}
                >
                  {pill.label}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Credentials Strip: Experience, Education & Certifications */}
        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {/* Experience Card */}
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-mono-code text-[11px] font-semibold tracking-wider text-[#3341FF] uppercase">
                <Briefcase className="h-3.5 w-3.5" />
                Experience
              </span>
              <span className="font-mono-code text-[11px] text-[var(--ink-muted)]">
                {PROFILE.experience[0].period}
              </span>
            </div>
            <h4 className="mt-2.5 text-base font-bold text-[var(--ink-primary)]">
              {PROFILE.experience[0].role}
            </h4>
            <p className="text-xs font-semibold text-[var(--ink-secondary)]">
              {PROFILE.experience[0].company}
            </p>
            <ul className="mt-3 space-y-1.5 font-mono-code text-xs leading-relaxed text-[var(--ink-muted)]">
              {PROFILE.experience[0].points.map((pt) => (
                <li key={pt} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#3341FF]" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Education Card */}
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-mono-code text-[11px] font-semibold tracking-wider text-[#FF6B35] uppercase">
                <GraduationCap className="h-3.5 w-3.5" />
                Education
              </span>
              <span className="font-mono-code text-[11px] text-[var(--ink-muted)]">
                {PROFILE.education.period}
              </span>
            </div>
            <h4 className="mt-2.5 text-base font-bold text-[var(--ink-primary)]">
              {PROFILE.education.institution}
            </h4>
            <p className="mt-0.5 text-xs font-medium text-[var(--ink-secondary)]">
              {PROFILE.education.degree}
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#B8F228]/35 px-3 py-1 font-mono-code text-xs font-bold text-[var(--ink-primary)]">
              {PROFILE.education.cgpa}
            </div>
          </div>

          {/* Certifications Card */}
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-mono-code text-[11px] font-semibold tracking-wider text-[#65A30D] uppercase">
                <Award className="h-3.5 w-3.5" />
                Certifications
              </span>
              <span className="font-mono-code text-[11px] text-[var(--ink-muted)]">2025</span>
            </div>
            <ul className="mt-3 space-y-2">
              {PROFILE.certifications.map((cert) => (
                <li
                  key={cert.title}
                  className="flex items-start justify-between gap-2 border-b border-[var(--border-subtle)] pb-1.5 last:border-b-0 last:pb-0"
                >
                  <div>
                    <div className="text-xs font-semibold text-[var(--ink-primary)]">
                      {cert.title}
                    </div>
                    <div className="font-mono-code text-[11px] text-[var(--ink-muted)]">
                      {cert.issuer}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
