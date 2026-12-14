import { useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Phone, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface CtaFooterProps {
  contactOpen: boolean;
  onOpenContact: () => void;
  onCloseContact: () => void;
}

export function CtaFooter({ contactOpen, onOpenContact, onCloseContact }: CtaFooterProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const copyValue = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <>
      {/* Electric Blue CTA Banner */}
      <section className="pt-4 pb-12">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <div className="relative overflow-hidden rounded-[28px] bg-[#3341FF] px-7 py-8 text-white shadow-xl sm:px-10 sm:py-10">
            <div className="flex flex-col items-start justify-between gap-7 lg:flex-row lg:items-center">
              {/* Left */}
              <div className="flex items-center gap-5">
                {/* Dark Starburst */}
                <svg
                  width="36"
                  height="36"
                  viewBox="0 0 40 40"
                  fill="none"
                  className="hidden shrink-0 text-[#111114] sm:block"
                  aria-hidden="true"
                >
                  <path
                    d="M20 3V37M3 20H37M8 8L32 32M32 8L8 32"
                    stroke="currentColor"
                    strokeWidth="6"
                    strokeLinecap="square"
                  />
                </svg>

                <div>
                  <div className="flex items-center gap-2 font-mono-code text-xs text-white/85">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#B8F228]" />
                    End of this little internet corner
                  </div>
                  <h2 className="mt-1.5 font-display text-3xl leading-tight font-extrabold tracking-tight sm:text-4xl">
                    Got an{' '}
                    <span className="text-[#B8F228] underline decoration-[#B8F228] decoration-4 underline-offset-4">
                      interesting
                    </span>
                    <br />
                    role or problem?
                  </h2>
                </div>
              </div>

              {/* Middle Copy */}
              <p className="max-w-xs border-white/25 text-sm leading-relaxed text-white/90 lg:border-l lg:pl-7">
                I&apos;m looking for Software Engineer (SDE), Full-Stack, Frontend &amp; Backend
                roles where I can ship fast UIs and reliable systems.
              </p>

              {/* Right Action Button */}
              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#111114] shadow-md transition-transform hover:-translate-y-0.5 hover:bg-[#B8F228]"
              >
                Let&apos;s talk
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--border-subtle)] py-8">
        <div className="mx-auto flex max-w-[1160px] flex-col items-center justify-between gap-4 px-5 sm:flex-row sm:px-8">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--ink-primary)] font-display text-base font-extrabold text-[var(--bg-page)]">
              S<span className="text-[#3341FF]">.</span>
            </span>
            <span className="font-mono-code text-xs font-bold tracking-wider text-[var(--ink-primary)]">
              {PROFILE.brand}
            </span>
          </div>

          <p className="text-center font-mono-code text-xs text-[var(--ink-muted)]">
            © 2026 {PROFILE.name} · {PROFILE.location}
          </p>

          <div className="flex items-center gap-3">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-card-subtle)] hover:text-[#3341FF]"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-card-subtle)] hover:text-[#3341FF]"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email Siraz"
              className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-card-subtle)] hover:text-[#3341FF]"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href="#home"
              aria-label="Back to top"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-strong)] text-[var(--ink-primary)] transition-colors hover:bg-[var(--ink-primary)] hover:text-[var(--bg-page)]"
            >
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>
      </footer>

      {/* Contact / Recruiter Quick-Action Modal */}
      {contactOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
          onClick={onCloseContact}
        >
          <div
            className="relative w-full max-w-md rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-2xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onCloseContact}
              aria-label="Close contact dialog"
              className="absolute top-5 right-5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--ink-primary)] hover:bg-[var(--bg-card-subtle)]"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#B8F228]/35 px-2.5 py-0.5 font-mono-code text-[11px] font-semibold text-[var(--ink-primary)]">
              <span className="h-2 w-2 rounded-full bg-[#65A30D]" />
              Immediate Interview Availability
            </span>

            <h3
              id="contact-modal-title"
              className="mt-3 font-display text-2xl font-extrabold text-[var(--ink-primary)]"
            >
              Connect with {PROFILE.name}
            </h3>
            <p className="mt-1 font-mono-code text-xs text-[var(--ink-muted)]">
              {PROFILE.availability} · {PROFILE.location}
            </p>

            <div className="mt-5 space-y-3">
              {/* Email Row */}
              <div className="flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card-subtle)] px-4 py-3">
                <div className="flex items-center gap-3 overflow-hidden">
                  <Mail className="h-4 w-4 shrink-0 text-[#3341FF]" />
                  <div className="truncate">
                    <div className="font-mono-code text-[10px] text-[var(--ink-muted)] uppercase">
                      Email
                    </div>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-sm font-semibold text-[var(--ink-primary)] hover:underline"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyValue(PROFILE.email, 'email')}
                  className="ml-2 inline-flex cursor-pointer items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono-code text-[11px] font-medium text-[var(--ink-primary)]"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="h-3 w-3 text-[#65A30D]" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" /> Copy
                    </>
                  )}
                </button>
              </div>

              {/* Phone Row */}
              <div className="flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card-subtle)] px-4 py-3">
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[#FF6B35]" />
                  <div>
                    <div className="font-mono-code text-[10px] text-[var(--ink-muted)] uppercase">
                      Phone
                    </div>
                    <a
                      href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                      className="text-sm font-semibold text-[var(--ink-primary)] hover:underline"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyValue(PROFILE.phone, 'phone')}
                  className="ml-2 inline-flex cursor-pointer items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono-code text-[11px] font-medium text-[var(--ink-primary)]"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="h-3 w-3 text-[#65A30D]" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" /> Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social & Resume Quick Buttons */}
            <div className="mt-5 grid grid-cols-2 gap-2.5">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-2.5 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[#3341FF] hover:text-[#3341FF]"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-2.5 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--ink-primary)]"
              >
                <Github className="h-4 w-4" />
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <a
              href={`mailto:${PROFILE.email}?subject=Interview%20Opportunity%20for%20Siraz%20Shaik`}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-[#3341FF] py-3 text-sm font-bold text-white transition-transform hover:-translate-y-0.5"
            >
              Send an Email Directly
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </>
  );
}
