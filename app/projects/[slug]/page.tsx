import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { PROJECTS, getProjectBySlug } from '@/lib/portfolio-data';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { ProjectSchematic } from '@/components/portfolio/ProjectSchematic';
import { MotionFade } from '@/components/portfolio/MotionSection';

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: 'Case Study Not Found — Stark Industrial' };
  }
  return {
    title: `${project.title} — Stark Industrial Case Study`,
    description: project.summary,
  };
}

export default async function ProjectCaseStudyPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIndex > 0 ? PROJECTS[currentIndex - 1] : null;
  const nextProject =
    currentIndex < PROJECTS.length - 1 ? PROJECTS[currentIndex + 1] : null;

  return (
    <div className="min-h-screen bg-graphite text-porcelain">
      <SiteHeader />

      <main id="main-content" className="py-12 lg:py-20">
        <MotionFade className="mx-auto max-w-[1040px] px-6">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-xs font-medium text-titanium-muted transition-colors hover:text-reactor-cyan"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Selected Work</span>
          </Link>

          {/* Header Metadata */}
          <div className="mt-8 border-b border-titanium/14 pb-8">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-titanium-muted">
              <span className="text-stark-gold">{project.code}</span>
              <span aria-hidden="true">·</span>
              <span className="text-reactor-cyan">{project.status}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{project.year}</span>
              <span aria-hidden="true">·</span>
              <span>{project.domain}</span>
            </div>

            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-porcelain sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-3 text-lg text-titanium">{project.subtitle}</p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link
                href={project.demoPath}
                className="inline-flex items-center gap-2 rounded-md bg-armor-red px-4 py-2.5 text-xs font-semibold text-porcelain transition-colors hover:bg-armor-red/90 whitespace-nowrap"
              >
                <span>Open Live Demonstration</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-titanium/25 px-4 py-2.5 text-xs font-medium text-porcelain transition-colors hover:border-reactor-cyan hover:text-reactor-cyan whitespace-nowrap"
              >
                <span>Inspect Repository</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Schematic + Technology Stack */}
          <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <ProjectSchematic
                variant={project.schematicVariant}
                title={project.title}
                className="h-full min-h-[220px]"
              />
            </div>
            <div className="flex flex-col justify-center rounded-xl border border-titanium/14 bg-graphite-elevated p-6 lg:col-span-6">
              <h2 className="font-mono text-xs uppercase tracking-wider text-reactor-cyan">
                Technology Stack
              </h2>
              <p className="mt-3 font-mono text-sm leading-relaxed text-porcelain">
                {project.techStack.join(' · ')}
              </p>

              <h2 className="mt-6 font-mono text-xs uppercase tracking-wider text-stark-gold">
                Personal Contribution
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-titanium-muted">
                {project.personalContribution}
              </p>
            </div>
          </div>

          {/* Problem Statement & Technical Architecture */}
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
            <section className="rounded-xl border border-titanium/14 bg-graphite-elevated p-6">
              <h2 className="font-display text-xl font-bold text-porcelain">
                Problem Statement
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-titanium-muted">
                {project.problemStatement}
              </p>
            </section>

            <section className="rounded-xl border border-titanium/14 bg-graphite-elevated p-6">
              <h2 className="font-display text-xl font-bold text-porcelain">
                Technical Architecture
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-titanium-muted">
                {project.architectureSummary}
              </p>
            </section>
          </div>

          {/* Architecture Node Pipeline */}
          <section className="mt-10 rounded-xl border border-titanium/14 bg-graphite-elevated p-6">
            <h2 className="font-display text-xl font-bold text-porcelain">
              System Dataflow
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {project.architectureNodes.map((node) => (
                <div
                  key={node.id}
                  className="rounded-lg border border-titanium/12 bg-graphite p-4"
                >
                  <p className="font-mono text-[11px] text-reactor-cyan">
                    {node.layer}
                  </p>
                  <h3 className="mt-1 font-display text-sm font-bold text-porcelain">
                    {node.label}
                  </h3>
                  <p className="mt-1 text-xs text-titanium-muted">{node.role}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Key Engineering Decisions */}
          <section className="mt-10 rounded-xl border border-titanium/14 bg-graphite-elevated p-6">
            <h2 className="font-display text-xl font-bold text-porcelain">
              Important Engineering Decisions
            </h2>
            <div className="mt-5 divide-y divide-titanium/10">
              {project.engineeringDecisions.map((item) => (
                <div key={item.decision} className="py-4 first:pt-0 last:pb-0">
                  <h3 className="font-display text-base font-semibold text-stark-gold">
                    {item.decision}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-titanium-muted">
                    {item.rationale}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Challenges & Verified Results */}
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
            <section className="rounded-xl border border-titanium/14 bg-graphite-elevated p-6">
              <h2 className="font-display text-xl font-bold text-porcelain">
                Engineering Challenges
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-titanium-muted">
                {project.challenges.map((challenge) => (
                  <li key={challenge} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-armor-red" aria-hidden="true" />
                    <span>{challenge}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-xl border border-titanium/14 bg-graphite-elevated p-6">
              <h2 className="font-display text-xl font-bold text-porcelain">
                Verified Results
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-titanium">
                {project.verifiedResults.map((result) => (
                  <li key={result} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-reactor-cyan" aria-hidden="true" />
                    <span>{result}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Case Study Pagination */}
          <nav
            aria-label="Case study navigation"
            className="mt-12 flex flex-col justify-between gap-4 border-t border-titanium/14 pt-8 sm:flex-row sm:items-center"
          >
            {prevProject ? (
              <Link
                href={`/projects/${prevProject.slug}`}
                className="inline-flex items-center gap-2 text-sm font-medium text-titanium-muted hover:text-porcelain"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Previous: {prevProject.title}</span>
              </Link>
            ) : (
              <span />
            )}

            {nextProject && (
              <Link
                href={`/projects/${nextProject.slug}`}
                className="inline-flex items-center gap-2 text-sm font-medium text-reactor-cyan hover:text-porcelain"
              >
                <span>Next: {nextProject.title}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
          </nav>
        </MotionFade>
      </main>

      <SiteFooter />
    </div>
  );
}
