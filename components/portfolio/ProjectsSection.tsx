'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import {
  PROJECTS,
  ProjectFilter,
  filterProjectsByStatus,
  getProjectCounts,
} from '@/lib/portfolio-data';
import { ProjectSchematic } from './ProjectSchematic';

const FILTER_OPTIONS: ProjectFilter[] = [
  'All',
  'Completed',
  'In Progress',
  'Experiment',
];

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All');
  const counts = getProjectCounts(PROJECTS);
  const visibleProjects = filterProjectsByStatus(PROJECTS, activeFilter);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-titanium/12 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-wide text-reactor-cyan">
              02. Selected Engineering Work
            </p>
            <h2
              id="projects-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-porcelain sm:text-4xl"
            >
              Systems, 3D architectures, and active builds
            </h2>
            <p className="mt-3 text-base text-titanium-muted">
              Each project links to a dedicated technical case study detailing problem statements, trade-offs, challenges, and verifiable outcomes.
            </p>
          </div>

          {/* Interactive segmented filter controls */}
          <div
            role="group"
            aria-label="Filter projects by status"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-titanium/15 bg-graphite-elevated p-1 self-start md:self-auto"
          >
            {FILTER_OPTIONS.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  aria-pressed={isSelected}
                  className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    isSelected
                      ? 'bg-porcelain text-graphite'
                      : 'text-titanium-muted hover:text-porcelain'
                  }`}
                >
                  {filter}{' '}
                  <span className="font-mono tabular-nums opacity-75">
                    ({counts[filter]})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
          data-testid="projects-grid"
        >
          {visibleProjects.map((project) => (
            <article
              key={project.slug}
              className="flex flex-col justify-between rounded-xl border border-titanium/14 bg-graphite-elevated p-6 transition-colors hover:border-titanium/30"
            >
              <div>
                <ProjectSchematic
                  variant={project.schematicVariant}
                  title={project.title}
                />

                {/* Clean unboxed metadata line (zero pill boxes) */}
                <div className="mt-5 flex flex-wrap items-center gap-2 font-mono text-xs text-titanium-muted">
                  <span className="text-stark-gold">{project.code}</span>
                  <span aria-hidden="true">·</span>
                  <span
                    className={
                      project.status === 'Completed'
                        ? 'text-reactor-cyan'
                        : project.status === 'In Progress'
                          ? 'text-stark-gold'
                          : 'text-titanium'
                    }
                  >
                    {project.status}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{project.year}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.domain}</span>
                </div>

                <h3 className="mt-2 font-display text-xl font-bold text-porcelain">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="hover:text-reactor-cyan transition-colors"
                  >
                    {project.title}
                  </Link>
                </h3>
                <p className="mt-1 text-sm font-medium text-titanium">
                  {project.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-titanium-muted">
                  {project.summary}
                </p>

                <p className="mt-4 font-mono text-xs text-titanium-muted">
                  {project.techStack.join(' · ')}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-titanium/10 pt-4">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-reactor-cyan transition-colors hover:text-porcelain whitespace-nowrap"
                >
                  <span>Read Case Study</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-titanium-muted underline-offset-4 hover:text-porcelain hover:underline whitespace-nowrap"
                >
                  Repository
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
