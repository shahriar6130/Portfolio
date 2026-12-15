import React from 'react';
import Link from 'next/link';
import { ArrowDownRight, ArrowUpRight, FileText } from 'lucide-react';
import {
  ARSENAL_GROUPS,
  ENGINEER_PROFILE,
  JOURNEY_MILESTONES,
  PROJECTS,
  RESEARCH_EXPERIMENTS,
} from '@/lib/portfolio-data';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { ArcReactorShowcase } from '@/components/reactor/ArcReactorShowcase';
import { ProjectsSection } from '@/components/portfolio/ProjectsSection';
import { ContactSection } from '@/components/portfolio/ContactSection';
import { ScrollChoreography } from '@/components/portfolio/ScrollChoreography';

export default function HomePage() {
  return (
    <div id="top" className="min-h-screen bg-graphite text-porcelain">
      <SiteHeader />
      <ScrollChoreography />

      <main id="main-content">
        {/* 1. Hero / System Activation */}
        <section
          id="reactor-showcase"
          aria-labelledby="hero-heading"
          className="relative py-12 lg:py-20"
        >
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="flex flex-col justify-center lg:col-span-6">
                <p className="font-mono text-xs tracking-wide text-reactor-cyan">
                  {ENGINEER_PROFILE.roleTitle} · {ENGINEER_PROFILE.location}
                </p>

                <h1
                  id="hero-heading"
                  className="mt-4 font-display text-4xl font-bold leading-[1.08] tracking-tight text-porcelain sm:text-5xl lg:text-[3.5rem]"
                >
                  {ENGINEER_PROFILE.headline}
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-titanium-muted sm:text-lg">
                  {ENGINEER_PROFILE.subheadline}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 rounded-md bg-armor-red px-5 py-3 text-sm font-semibold text-porcelain transition-colors hover:bg-armor-red/90 whitespace-nowrap"
                  >
                    <span>Explore Selected Work</span>
                    <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <Link
                    href={ENGINEER_PROFILE.resumePath}
                    className="inline-flex items-center gap-2 rounded-md border border-titanium/25 px-4 py-3 text-sm font-medium text-porcelain transition-colors hover:border-reactor-cyan hover:text-reactor-cyan whitespace-nowrap"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    <span>Engineering Resume</span>
                  </Link>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-5 text-xs font-medium text-titanium-muted">
                  <a
                    href={ENGINEER_PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 underline-offset-4 hover:text-porcelain hover:underline"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <span aria-hidden="true">/</span>
                  <a
                    href={ENGINEER_PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 underline-offset-4 hover:text-porcelain hover:underline"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <span aria-hidden="true">/</span>
                  <a
                    href="#contact"
                    className="underline-offset-4 hover:text-porcelain hover:underline"
                  >
                    Direct Contact
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <ArcReactorShowcase />
              </div>
            </div>

            {/* Full-width 4-column engineering spec strip below the hero split */}
            <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-titanium/14 bg-titanium/14 lg:grid-cols-4">
              <div className="bg-graphite-elevated p-5">
                <p className="font-mono text-xs text-titanium-muted">Case Studies</p>
                <p className="mt-1 font-display text-xl font-bold tabular-nums text-porcelain sm:text-2xl">
                  {PROJECTS.length} Documented
                </p>
              </div>
              <div className="bg-graphite-elevated p-5">
                <p className="font-mono text-xs text-titanium-muted">3D Architecture</p>
                <p className="mt-1 font-display text-xl font-bold text-porcelain sm:text-2xl">
                  100% Procedural
                </p>
              </div>
              <div className="bg-graphite-elevated p-5">
                <p className="font-mono text-xs text-titanium-muted">Accessibility</p>
                <p className="mt-1 font-display text-xl font-bold text-porcelain sm:text-2xl">
                  WCAG AA · Static
                </p>
              </div>
              <div className="bg-graphite-elevated p-5">
                <p className="font-mono text-xs text-titanium-muted">Availability</p>
                <p className="mt-1 font-display text-xl font-bold text-reactor-cyan sm:text-2xl">
                  Open to Roles
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. About the Engineer */}
        <section
          id="about"
          aria-labelledby="about-heading"
          data-reveal-section
          className="border-t border-titanium/12 py-20 lg:py-24"
        >
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 px-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs tracking-wide text-reactor-cyan">
                01. About the Engineer
              </p>
              <h2
                id="about-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-porcelain sm:text-4xl"
              >
                Credible engineering before visual spectacle
              </h2>
            </div>

            <div className="lg:col-span-7">
              <p className="text-base leading-relaxed text-titanium sm:text-lg">
                {ENGINEER_PROFILE.aboutSummary}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-6 border-t border-titanium/12 pt-8 sm:grid-cols-3">
                <div>
                  <h3 className="font-display text-base font-semibold text-porcelain">
                    Deterministic State
                  </h3>
                  <p className="mt-2 text-sm text-titanium-muted">
                    Pure TypeScript domain rules decoupled from rendering, verified by unit assertions.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-porcelain">
                    Hardware-Aware 3D
                  </h3>
                  <p className="mt-2 text-sm text-titanium-muted">
                    Studio IBL, instanced geometries, and automatic fallbacks when WebGL or motion is restricted.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-porcelain">
                    Recruiter Clarity
                  </h3>
                  <p className="mt-2 text-sm text-titanium-muted">
                    Transparent project statuses, explicit constraints, and zero fabricated metrics.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Selected Projects */}
        <ProjectsSection />

        {/* 4. Technical Arsenal */}
        <section
          id="arsenal"
          aria-labelledby="arsenal-heading"
          data-reveal-section
          className="border-t border-titanium/12 py-20 lg:py-24"
        >
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="max-w-2xl">
              <p className="font-mono text-xs tracking-wide text-reactor-cyan">
                03. Technical Arsenal
              </p>
              <h2
                id="arsenal-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-porcelain sm:text-4xl"
              >
                Core stack and production disciplines
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {ARSENAL_GROUPS.map((group) => (
                <div
                  key={group.category}
                  className="rounded-xl border border-titanium/14 bg-graphite-elevated p-6"
                >
                  <h3 className="font-display text-lg font-bold text-porcelain">
                    {group.category}
                  </h3>
                  <p className="mt-2 text-sm text-titanium-muted">{group.focus}</p>

                  <dl className="mt-6 space-y-4 border-t border-titanium/10 pt-5">
                    {group.tools.map((tool) => (
                      <div key={tool.name}>
                        <dt className="font-mono text-xs font-medium text-stark-gold">
                          {tool.name}
                        </dt>
                        <dd className="mt-0.5 text-sm text-titanium-muted">
                          {tool.application}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Engineering Journey */}
        <section
          id="journey"
          aria-labelledby="journey-heading"
          data-reveal-section
          className="border-t border-titanium/12 py-20 lg:py-24"
        >
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="max-w-2xl">
              <p className="font-mono text-xs tracking-wide text-reactor-cyan">
                04. Engineering Journey
              </p>
              <h2
                id="journey-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-porcelain sm:text-4xl"
              >
                How the architecture evolved
              </h2>
            </div>

            <ol className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {JOURNEY_MILESTONES.map((milestone) => (
                <li
                  key={milestone.period}
                  className="rounded-xl border border-titanium/14 bg-graphite-elevated p-6"
                >
                  <p className="font-mono text-xs text-stark-gold">
                    {milestone.period}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-bold text-porcelain">
                    {milestone.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-titanium-muted">
                    {milestone.context}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-titanium-muted">
                    {milestone.focus}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-titanium/10 pt-4 text-xs text-titanium">
                    {milestone.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-reactor-cyan" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 6. Research & Experiments */}
        <section
          id="experiments"
          aria-labelledby="experiments-heading"
          data-reveal-section
          className="border-t border-titanium/12 py-20 lg:py-24"
        >
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="max-w-2xl">
              <p className="font-mono text-xs tracking-wide text-reactor-cyan">
                05. Research & Experiments
              </p>
              <h2
                id="experiments-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-porcelain sm:text-4xl"
              >
                Active technical investigations
              </h2>
              <p className="mt-3 text-base text-titanium-muted">
                Ongoing prototypes and shader studies explicitly separated from completed production work.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {RESEARCH_EXPERIMENTS.map((exp) => (
                <article
                  key={exp.id}
                  className="flex flex-col justify-between rounded-xl border border-titanium/14 bg-graphite-elevated p-6"
                >
                  <div>
                    <div className="flex items-center gap-2 font-mono text-xs text-titanium-muted">
                      <span className="text-stark-gold uppercase">{exp.id}</span>
                      <span aria-hidden="true">·</span>
                      <span>{exp.status}</span>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold text-porcelain">
                      {exp.title}
                    </h3>
                    <p className="mt-3 text-sm text-titanium">
                      {exp.hypothesis}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-titanium-muted">
                      {exp.notes}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-titanium/10 pt-4 flex items-center justify-between gap-3">
                    <span className="font-mono text-xs text-titanium-muted">
                      {exp.stack.join(' · ')}
                    </span>
                    {exp.caseStudySlug && (
                      <Link
                        href={`/projects/${exp.caseStudySlug}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-reactor-cyan hover:text-porcelain whitespace-nowrap"
                      >
                        <span>Notes</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Contact */}
        <ContactSection />
      </main>

      <SiteFooter />
    </div>
  );
}
