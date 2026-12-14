import { useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Container, Database, Globe, Server, ShieldCheck, Zap } from 'lucide-react';

const FLOW_NODES = [
  {
    id: 'client',
    label: 'Client Request (GET /:slug)',
    detail: 'Browser or API client hits edge route with custom alias or 8-char NanoID code.',
    icon: Globe,
  },
  {
    id: 'express',
    label: 'Express.js + Zod Schema',
    detail: 'Validates payload format, URL safety, and alias constraints before hitting DB.',
    icon: ShieldCheck,
  },
  {
    id: 'drizzle',
    label: 'Drizzle ORM Unique Index Lookup',
    detail: 'Queries PostgreSQL with UUID primary keys and B-tree indexed slug columns.',
    icon: Database,
  },
  {
    id: 'redirect',
    label: 'HTTP 302 Redirect (< 50ms)',
    detail: 'Returns permanent/temporary redirect header with sub-50ms p95 response time.',
    icon: Zap,
  },
];

const KEY_TECH = [
  {
    name: 'Node.js + Express / Spring Boot',
    desc: 'High-throughput REST APIs & layered DI',
    icon: Server,
  },
  {
    name: 'PostgreSQL + Drizzle ORM / JPA',
    desc: 'UUID schemas & unique indexed lookups',
    icon: Database,
  },
  {
    name: 'Docker Compose + AWS',
    desc: 'Containerized parity on EC2 & S3',
    icon: Container,
  },
  {
    name: 'React 19 + Tailwind CSS',
    desc: 'Responsive UI & instant link analytics',
    icon: Globe,
  },
];

export function EngineeringSection() {
  const [activeNode, setActiveNode] = useState<string>('drizzle');
  const activeDetail = FLOW_NODES.find((n) => n.id === activeNode) ?? FLOW_NODES[2];

  return (
    <section id="engineering" className="py-6 sm:py-10">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <div className="rounded-[30px] border border-white/10 bg-[#121316] p-7 text-white shadow-2xl sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
            {/* Left Column */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2 font-mono-code text-[11px] font-semibold tracking-widest text-[#B8F228] uppercase">
                <span className="h-2.5 w-2.5 rounded-full bg-[#B8F228]" />
                THE ENGINEERING UNDERNEATH
              </div>

              <h2 className="mt-4 font-display text-3xl leading-[1.08] font-extrabold tracking-tight sm:text-4xl">
                What happens when a link resolves in{' '}
                <span className="text-[#B8F228]">under 50ms</span>?
              </h2>

              <p className="mt-4 font-mono-code text-[13px] leading-relaxed text-zinc-400">
                A short breakdown of the SnipURL backend: collision-resistant NanoID generation,
                Zod request validation, unique-indexed PostgreSQL lookups via Drizzle ORM, and
                Dockerized deployment.
              </p>

              {/* Metric Pills */}
              <div className="mt-5 flex flex-wrap gap-2 font-mono-code text-xs">
                <span className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-zinc-200">
                  HTTP 302 <span className="font-semibold text-[#B8F228]">&lt; 50ms</span>
                </span>
                <span className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-zinc-200">
                  Schema <span className="font-semibold text-[#B8F228]">UUID + Index</span>
                </span>
                <span className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-zinc-200">
                  KeyGen <span className="font-semibold text-[#B8F228]">NanoID</span>
                </span>
                <span className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-zinc-200">
                  Deploy <span className="font-semibold text-[#B8F228]">Docker Compose</span>
                </span>
              </div>

              <div className="mt-6">
                <a
                  href="https://github.com/Siraz78/URL_SHORTNER"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono-code text-xs font-semibold text-[#B8F228] underline underline-offset-4 transition-opacity hover:opacity-80"
                >
                  Inspect the backend repository
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Center Column — Interactive Node Architecture Graph */}
            <div className="border-y border-white/10 py-6 lg:col-span-4 lg:border-x lg:border-y-0 lg:px-7 lg:py-0">
              <div className="space-y-2.5">
                {FLOW_NODES.map((node, index) => {
                  const Icon = node.icon;
                  const isSelected = activeNode === node.id;
                  return (
                    <div key={node.id} className="flex flex-col items-start">
                      <div className="flex w-full items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setActiveNode(node.id)}
                          className={`flex w-full cursor-pointer items-center gap-2.5 rounded-full border px-4 py-2.5 text-left text-xs font-medium transition-all ${
                            isSelected
                              ? 'border-[#B8F228] bg-[#B8F228]/15 text-white shadow-[0_0_20px_rgba(184,242,40,0.12)]'
                              : 'border-white/20 bg-white/[0.03] text-zinc-300 hover:border-white/40 hover:bg-white/[0.07]'
                          }`}
                        >
                          <Icon
                            className={`h-3.5 w-3.5 shrink-0 ${
                              isSelected ? 'text-[#B8F228]' : 'text-zinc-400'
                            }`}
                          />
                          <span className="truncate">{node.label}</span>
                        </button>
                        {index === 1 && (
                          <div className="hidden items-center gap-1 text-zinc-500 xl:flex">
                            <ArrowRight className="h-3.5 w-3.5" />
                            <span className="rounded-full border border-dashed border-white/25 px-2.5 py-1.5 font-mono-code text-[10px] whitespace-nowrap text-zinc-400">
                              Alias check
                            </span>
                          </div>
                        )}
                      </div>

                      {index < FLOW_NODES.length - 1 && (
                        <div className="ml-6 py-0.5 text-zinc-500">
                          <ArrowDown className="h-3.5 w-3.5" />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Interactive Node Explainer */}
              <div className="mt-4 rounded-xl border border-white/10 bg-black/40 p-3 font-mono-code text-[11px] leading-relaxed text-zinc-300">
                <span className="font-semibold text-[#B8F228]">{activeDetail.label}:</span>{' '}
                {activeDetail.detail}
              </div>
            </div>

            {/* Right Column — Key Technologies */}
            <div className="lg:col-span-3">
              <h3 className="inline-block border-b border-white/30 pb-1 text-sm font-semibold text-white">
                Key technologies
              </h3>

              <div className="mt-5 space-y-4">
                {KEY_TECH.map((tech) => {
                  const Icon = tech.icon;
                  return (
                    <div key={tech.name} className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-zinc-300">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-white">{tech.name}</div>
                        <div className="text-xs text-zinc-400">{tech.desc}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
