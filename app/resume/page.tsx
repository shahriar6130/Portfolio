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
    <div className="min-h-screen bg-graphite text-porcelain print:min-h-0 print:bg-white print:text-black">
      <div className="no-print">
        <SiteHeader />
      </div>

      <main id="main-content" className="py-12 lg:py-16 print:py-0">
        <div className="mx-auto max-w-[900px] px-6 print:max-w-none print:px-0">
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

          <article className="surface-porcelain rounded-xl border border-titanium/20 bg-porcelain p-8 text-graphite sm:p-10 print:rounded-none print:border-0 print:bg-white print:p-0 print:text-black">
            <header className="border-b border-graphite/15 pb-6 print:border-black/25">
              <h1 className="font-display text-3xl font-bold text-graphite print:text-black">
                {ENGINEER_PROFILE.brand}
              </h1>
              <p className="mt-1 text-base font-medium text-cyan-ink print:text-black">
                {ENGINEER_PROFILE.roleTitle}
              </p>
              <p className="technical-meta mt-2 text-ink-muted print:text-black">
                {ENGINEER_PROFILE.location} · {ENGINEER_PROFILE.email}
              </p>
            </header>

            <section className="mt-6">
              <h2 className="eyebrow-light uppercase tracking-wider font-medium text-gold-ink print:text-black">
                Profile Summary
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-graphite print:text-black">
                {ENGINEER_PROFILE.aboutSummary}
              </p>
            </section>

            <section className="mt-8">
              <h2 className="eyebrow-light uppercase tracking-wider font-medium text-gold-ink print:text-black">
                Selected Engineering Builds
              </h2>
              <div className="mt-3 space-y-5">
                {PROJECTS.map((project) => (
                  <div
                    key={project.slug}
                    className="border-b border-graphite/12 pb-4 last:border-b-0 last:pb-0 print:border-black/15"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-base font-bold text-graphite print:text-black">
                        {project.title}
                      </h3>
                      <span className="technical-meta text-ink-muted print:text-black">
                        {project.status} · {project.year}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-ink-muted print:text-black">
                      {project.personalContribution}
                    </p>
                    <p className="technical-meta mt-1.5 text-cyan-ink print:text-black">
                      Stack: {project.techStack.join(', ')}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-8">
              <h2 className="eyebrow-light uppercase tracking-wider font-medium text-gold-ink print:text-black">
                Technical Capabilities
              </h2>
              <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {ARSENAL_GROUPS.map((group) => (
                  <div key={group.category}>
                    <h3 className="font-display text-sm font-semibold text-graphite print:text-black">
                      {group.category}
                    </h3>
                    <ul className="mt-1.5 space-y-1 text-xs text-ink-muted print:text-black">
                      {group.tools.map((tool) => (
                        <li key={tool.name}>{tool.name}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-8">
              <h2 className="eyebrow-light uppercase tracking-wider font-medium text-gold-ink print:text-black">
                Engineering Progression
              </h2>
              <div className="mt-3 space-y-3">
                {JOURNEY_MILESTONES.map((item) => (
                  <div key={item.period}>
                    <p className="technical-meta text-cyan-ink print:text-black">
                      {item.period} — {item.title}
                    </p>
                    <p className="mt-0.5 text-xs text-ink-muted print:text-black">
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
