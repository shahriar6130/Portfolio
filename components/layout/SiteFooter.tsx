import React from 'react';
import Link from 'next/link';
import { ENGINEER_PROFILE } from '@/lib/portfolio-data';

export function SiteFooter() {
  return (
    <footer className="border-t border-titanium/12 bg-graphite py-10">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-sm font-semibold text-porcelain">
            {ENGINEER_PROFILE.brand}
          </p>
          <p className="mt-1 text-xs text-titanium-muted">
            {ENGINEER_PROFILE.roleTitle} · Built with Next.js, TypeScript, and procedural Three.js.
          </p>
        </div>

        <nav aria-label="Footer links" className="flex flex-wrap items-center gap-6 text-xs font-medium text-titanium-muted">
          <Link href="/resume" className="whitespace-nowrap transition-colors hover:text-porcelain">
            Resume
          </Link>
          <a
            href={ENGINEER_PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap transition-colors hover:text-porcelain"
          >
            GitHub
          </a>
          <a
            href={ENGINEER_PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap transition-colors hover:text-porcelain"
          >
            LinkedIn
          </a>
          <a href="#top" className="whitespace-nowrap transition-colors hover:text-porcelain">
            Back to top
          </a>
        </nav>
      </div>
    </footer>
  );
}
