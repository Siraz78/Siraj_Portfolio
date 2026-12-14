import { CS_FUNDAMENTALS, SKILL_GROUPS } from '../data/portfolio';

const DOT_MAP = {
  blue: 'bg-[#3341FF]',
  orange: 'bg-[#FF6B35]',
  green: 'bg-[#65A30D]',
};

export function SkillsSection() {
  return (
    <section id="skills" className="border-t border-[var(--border-subtle)] py-16 sm:py-20">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-2 font-mono-code text-xs font-semibold tracking-widest text-[#3341FF] uppercase">
              <span className="h-2 w-2 rounded-full bg-[#3341FF]" />
              MY TECH STACK
            </div>
            <h2 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-[var(--ink-primary)] sm:text-5xl">
              Skills &amp; tools.
            </h2>
          </div>

          <p className="max-w-md font-mono-code text-xs leading-relaxed text-[var(--ink-muted)] sm:text-[13px]">
            What I reach for when building production software — from Spring Boot &amp; PostgreSQL
            to React UIs and containerized AWS deployments.
          </p>
        </div>

        {/* 6 Bento Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.title}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-colors hover:border-[var(--ink-muted)]/50 sm:p-6"
            >
              <div className="flex items-center gap-2">
                <span className={`h-2.5 w-2.5 rounded-full ${DOT_MAP[group.dotColor]}`} />
                <h3 className="text-sm font-bold text-[var(--ink-primary)]">{group.title}</h3>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item.name}
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--ink-primary)] transition-transform hover:-translate-y-0.5"
                  >
                    <span
                      className="flex h-4 w-4 items-center justify-center rounded-full text-[8px] font-bold text-white"
                      style={{ backgroundColor: item.color }}
                    >
                      {item.badge.slice(0, 2)}
                    </span>
                    {item.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* CS Fundamentals Strip */}
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono-code text-xs">
          <span className="font-semibold tracking-wider text-[var(--ink-primary)] uppercase">
            CS FUNDAMENTALS →
          </span>
          {CS_FUNDAMENTALS.map((topic) => (
            <span key={topic} className="text-[var(--ink-muted)]">
              {topic}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
