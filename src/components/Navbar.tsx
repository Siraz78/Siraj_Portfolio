import { ArrowUpRight, Moon, Sun } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface NavbarProps {
  activeSection: string;
  darkMode: boolean;
  onToggleTheme: () => void;
  onOpenContact: () => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
];

export function Navbar({ activeSection, darkMode, onToggleTheme, onOpenContact }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-page)]/90 backdrop-blur-md transition-colors">
      <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between px-5 sm:px-8">
        {/* Monogram Badge */}
        <a
          href="#home"
          className="group flex items-center gap-2.5 focus:outline-none"
          aria-label="Siraz Shaik Home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--ink-primary)] font-display text-lg font-extrabold text-[var(--bg-page)] transition-transform group-hover:-rotate-3">
            S<span className="text-[#3341FF]">.</span>
          </span>
          <span className="hidden font-mono-code text-xs font-semibold tracking-wider text-[var(--ink-muted)] sm:inline">
            {PROFILE.brand}
          </span>
        </a>

        {/* Navigation Links */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative py-5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[var(--ink-primary)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-0 bottom-0 h-[2.5px] rounded-full bg-[#3341FF]" />
                )}
              </a>
            );
          })}
          <button
            type="button"
            onClick={onOpenContact}
            className="inline-flex cursor-pointer items-center gap-1 py-5 text-sm font-medium text-[var(--ink-muted)] transition-colors hover:text-[var(--ink-primary)]"
          >
            Contact
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-transparent text-[var(--ink-primary)] transition-colors hover:border-[var(--border-subtle)] hover:bg-[var(--bg-card-subtle)]"
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-1.5 text-sm font-semibold text-[var(--ink-primary)] transition-all hover:-translate-y-0.5 hover:bg-[var(--ink-primary)] hover:text-[var(--bg-page)]"
          >
            Resume
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Mobile Nav Strip */}
      <div className="flex items-center justify-center gap-5 border-t border-[var(--border-subtle)] px-4 py-2 md:hidden">
        {NAV_ITEMS.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`text-xs font-medium ${
              activeSection === item.id ? 'font-semibold text-[#3341FF]' : 'text-[var(--ink-muted)]'
            }`}
          >
            {item.label}
          </a>
        ))}
        <button
          type="button"
          onClick={onOpenContact}
          className="inline-flex cursor-pointer items-center gap-0.5 text-xs font-medium text-[var(--ink-muted)]"
        >
          Contact <ArrowUpRight className="h-3 w-3" />
        </button>
      </div>
    </header>
  );
}
