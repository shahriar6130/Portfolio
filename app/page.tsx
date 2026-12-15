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
import {
  SectionEyebrow,
  industrialButtonVariants,
  industrialCardVariants,
} from '@/components/ui/IndustrialPrimitives';
import { cn } from '@/lib/utils';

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
                <SectionEyebrow>
                  {ENGINEER_PROFILE.roleTitle} · {ENGINEER_PROFILE.location}
                </SectionEyebrow>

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
                    className={industrialButtonVariants({ variant: 'primary', size: 'lg' })}
                  >
                    <span>Explore Selected Work</span>
                    <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <Link
                    href={ENGINEER_PROFILE.resumePath}
                    className={industrialButtonVariants({ variant: 'secondary', size: 'lg' })}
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
                <p className="technical-meta text-titanium-muted">Case Studies</p>
                <p className="mt-1 font-display text-xl font-bold tabular-nums text-porcelain sm:text-2xl">
                  {PROJECTS.length} Documented
                </p>
              </div>
              <div className="bg-graphite-elevated p-5">
                <p className="technical-meta text-titanium-muted">3D Architecture</p>
                <p className="mt-1 font-display text-xl font-bold text-porcelain sm:text-2xl">
                  100% Procedural
                </p>
              </div>
              <div className="bg-graphite-elevated p-5">
                <p className="technical-meta text-titanium-muted">Accessibility</p>
                <p className="mt-1 font-display text-xl font-bold text-porcelain sm:text-2xl">
                  WCAG AA · Static
                </p>
              </div>
              <div className="bg-graphite-elevated p-5">
                <p className="technical-meta text-titanium-muted">Availability</p>
                <p className="mt-1 font-display text-xl font-bold text-reactor-cyan sm:text-2xl">
                  Open to Roles
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. About the Engineer — Hybrid Porcelain Architectural Band */}
        <section
          id="about"
          aria-labelledby="about-heading"
          data-reveal-section
          className="surface-porcelain relative border-t border-graphite/12 bg-porcelain py-20 text-graphite lg:py-24"
        >
          <div className="industrial-grid-light pointer-events-none absolute inset-0 opacity-65" />
          <div className="relative z-10 mx-auto grid max-w-[1200px] grid-cols-1 gap-10 px-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionEyebrow surface="light">01. About the Engineer</SectionEyebrow>
              <h2
                id="about-heading"
                className="section-heading mt-2 text-graphite"
              >
                Credible engineering before visual spectacle
              </h2>
            </div>

            <div className="lg:col-span-7">
              <p className="text-base leading-relaxed text-graphite sm:text-lg">
                {ENGINEER_PROFILE.aboutSummary}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-6 border-t border-graphite/14 pt-8 sm:grid-cols-3">
                <div>
                  <h3 className="font-display text-base font-semibold text-graphite">
                    Deterministic State
                  </h3>
                  <p className="mt-2 text-sm text-ink-muted">
                    Pure TypeScript domain rules decoupled from rendering, verified by unit assertions.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-graphite">
                    Hardware-Aware 3D
                  </h3>
                  <p className="mt-2 text-sm text-ink-muted">
                    Studio IBL, instanced geometries, and automatic fallbacks when WebGL or motion is restricted.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-graphite">
                    Recruiter Clarity
                  </h3>
                  <p className="mt-2 text-sm text-ink-muted">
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
          className="border-t border-titanium/12 bg-graphite py-20 lg:py-24"
        >
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="max-w-2xl">
              <SectionEyebrow>03. Technical Arsenal</SectionEyebrow>
              <h2
                id="arsenal-heading"
                className="section-heading mt-2 text-porcelain"
              >
                Core stack and production disciplines
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {ARSENAL_GROUPS.map((group) => (
                <div
                  key={group.category}
                  className={industrialCardVariants({ surface: 'graphite' })}
                >
                  <h3 className="font-display text-lg font-bold text-porcelain">
                    {group.category}
                  </h3>
                  <p className="mt-2 text-sm text-titanium-muted">{group.focus}</p>

                  <dl className="mt-6 space-y-4 border-t border-titanium/12 pt-5">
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

        {/* 5. Engineering Journey — Hybrid Porcelain Architectural Band */}
        <section
          id="journey"
          aria-labelledby="journey-heading"
          data-reveal-section
          className="surface-porcelain relative border-t border-graphite/12 bg-porcelain py-20 text-graphite lg:py-24"
        >
          <div className="industrial-grid-light pointer-events-none absolute inset-0 opacity-65" />
          <div className="relative z-10 mx-auto max-w-[1200px] px-6">
            <div className="max-w-2xl">
              <SectionEyebrow surface="light">04. Engineering Journey</SectionEyebrow>
              <h2
                id="journey-heading"
                className="section-heading mt-2 text-graphite"
              >
                How the architecture evolved
              </h2>
            </div>

            <ol className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {JOURNEY_MILESTONES.map((milestone) => (
                <li
                  key={milestone.period}
                  className={industrialCardVariants({ surface: 'porcelain' })}
                >
                  <p className="technical-meta font-medium text-gold-ink">
                    {milestone.period}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-bold text-graphite">
                    {milestone.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-ink-muted">
                    {milestone.context}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {milestone.focus}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-graphite/12 pt-4 text-xs text-graphite">
                    {milestone.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-cyan-ink" aria-hidden="true" />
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
          className="border-t border-titanium/12 bg-graphite py-20 lg:py-24"
        >
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="max-w-2xl">
              <SectionEyebrow>05. Research & Experiments</SectionEyebrow>
              <h2
                id="experiments-heading"
                className="section-heading mt-2 text-porcelain"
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
                  className={cn(
                    industrialCardVariants({ surface: 'graphite' }),
                    'flex flex-col justify-between'
                  )}
                >
                  <div>
                    <div className="technical-meta flex items-center gap-2 text-titanium-muted">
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

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-titanium/12 pt-4">
                    <span className="technical-meta text-titanium-muted">
                      {exp.stack.join(' · ')}
                    </span>
                    {exp.caseStudySlug && (
                      <Link
                        href={`/projects/${exp.caseStudySlug}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-reactor-cyan transition-colors hover:text-porcelain whitespace-nowrap"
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
