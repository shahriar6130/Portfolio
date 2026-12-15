'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { ENGINEER_PROFILE } from '@/lib/portfolio-data';
import { industrialButtonVariants } from '@/components/ui/IndustrialPrimitives';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  { href: '/#about', label: 'About' },
  { href: '/#projects', label: 'Projects' },
  { href: '/#arsenal', label: 'Arsenal' },
  { href: '/#journey', label: 'Journey' },
  { href: '/#contact', label: 'Contact' },
];

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-titanium/12 bg-graphite/95">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-4">
        {/* Zone 1: Single-line Brand Wordmark */}
        <Link
          href="/"
          className="font-display text-lg font-bold tracking-tight text-porcelain whitespace-nowrap shrink-0"
        >
          {ENGINEER_PROFILE.brand}
        </Link>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-titanium-muted"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 underline-offset-4 transition-colors hover:text-porcelain hover:underline"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href={ENGINEER_PROFILE.resumePath}
            className={cn(
              industrialButtonVariants({ variant: 'primary', size: 'sm' }),
              'hidden sm:inline-flex'
            )}
          >
            View Resume
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-titanium/20 text-porcelain md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-titanium/12 bg-graphite px-6 py-4 md:hidden"
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-sm font-medium text-titanium hover:text-porcelain"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={ENGINEER_PROFILE.resumePath}
              onClick={() => setMobileOpen(false)}
              className={cn(
                industrialButtonVariants({ variant: 'primary', size: 'md' }),
                'mt-2 w-full text-sm'
              )}
            >
              View Resume
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
