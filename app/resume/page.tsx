import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import {
  ARSENAL_GROUPS,
  ENGINEER_PROFILE,
  JOURNEY_MILESTONES,
  PROJECTS,
} from '@/lib/portfolio-data';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { PrintResumeButton } from '@/components/portfolio/PrintResumeButton';

export const metadata: Metadata = {
  title: 'Engineering Resume — Stark Industrial',
  description:
    'Printable technical resume and engineering dossier for Stark Industrial portfolio.',
};

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-graphite text-porcelain">
      <div className="no-print">
        <SiteHeader />
      </div>

      <main id="main-content" className="py-12 lg:py-16">
        <div className="mx-auto max-w-[900px] px-6">
          <div className="no-print mb-8 flex items-center justify-between gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-medium text-titanium-muted hover:text-reactor-cyan"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Portfolio</span>
            </Link>
            <PrintResumeButton />
          </div>

          <article className="rounded-xl border border-titanium/18 bg-graphite-elevated p-8 sm:p-10 print:border-0 print:bg-white print:p-0 print:text-black">
            <header className="border-b border-titanium/14 pb-6 print:border-slate-300">
              <h1 className="font-display text-3xl font-bold text-porcelain print:text-black">
                {ENGINEER_PROFILE.brand}
              </h1>
              <p className="mt-1 text-base font-medium text-reactor-cyan print:text-slate-700">
                {ENGINEER_PROFILE.roleTitle}
              </p>
              <p className="mt-2 font-mono text-xs text-titanium-muted print:text-slate-600">
                {ENGINEER_PROFILE.location} · {ENGINEER_PROFILE.email}
              </p>
            </header>

            <section className="mt-6">
              <h2 className="font-mono text-xs uppercase tracking-wider text-stark-gold print:text-slate-800">
                Profile Summary
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-titanium print:text-slate-800">
                {ENGINEER_PROFILE.aboutSummary}
              </p>
            </section>

            <section className="mt-8">
              <h2 className="font-mono text-xs uppercase tracking-wider text-stark-gold print:text-slate-800">
                Selected Engineering Builds
              </h2>
              <div className="mt-3 space-y-5">
                {PROJECTS.map((project) => (
                  <div
                    key={project.slug}
                    className="border-b border-titanium/10 pb-4 last:border-b-0 last:pb-0 print:border-slate-200"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-base font-bold text-porcelain print:text-black">
                        {project.title}
                      </h3>
                      <span className="font-mono text-xs text-titanium-muted print:text-slate-600">
                        {project.status} · {project.year}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-titanium-muted print:text-slate-700">
                      {project.personalContribution}
                    </p>
                    <p className="mt-1.5 font-mono text-[11px] text-reactor-cyan print:text-slate-600">
                      Stack: {project.techStack.join(', ')}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-8">
              <h2 className="font-mono text-xs uppercase tracking-wider text-stark-gold print:text-slate-800">
                Technical Capabilities
              </h2>
              <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {ARSENAL_GROUPS.map((group) => (
                  <div key={group.category}>
                    <h3 className="font-display text-sm font-semibold text-porcelain print:text-black">
                      {group.category}
                    </h3>
                    <ul className="mt-1.5 space-y-1 text-xs text-titanium-muted print:text-slate-700">
                      {group.tools.map((tool) => (
                        <li key={tool.name}>{tool.name}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-8">
              <h2 className="font-mono text-xs uppercase tracking-wider text-stark-gold print:text-slate-800">
                Engineering Progression
              </h2>
              <div className="mt-3 space-y-3">
                {JOURNEY_MILESTONES.map((item) => (
                  <div key={item.period}>
                    <p className="font-mono text-xs text-reactor-cyan print:text-slate-600">
                      {item.period} — {item.title}
                    </p>
                    <p className="mt-0.5 text-xs text-titanium-muted print:text-slate-700">
                      {item.focus}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </article>
        </div>
      </main>

      <div className="no-print">
        <SiteFooter />
      </div>
    </div>
  );
}
