import React from 'react';
import { ProjectCaseStudy } from '@/lib/portfolio-data';

interface ProjectSchematicProps {
  variant: ProjectCaseStudy['schematicVariant'];
  title: string;
  className?: string;
}

export function ProjectSchematic({
  variant,
  title,
  className = 'h-44',
}: ProjectSchematicProps) {
  return (
    <div
      className={`relative flex w-full items-center justify-center overflow-hidden rounded-lg border border-titanium/12 bg-graphite p-4 ${className}`}
      role="img"
      aria-label={`Technical schematic diagram for ${title}`}
    >
      <div className="industrial-grid pointer-events-none absolute inset-0 opacity-50" />

      {variant === 'reactor' && (
        <svg viewBox="0 0 280 140" className="relative z-10 h-full w-full" aria-hidden="true">
          <circle cx="140" cy="70" r="54" fill="none" stroke="var(--color-titanium)" strokeWidth="1.5" strokeOpacity="0.6" />
          <circle cx="140" cy="70" r="40" fill="none" stroke="var(--color-stark-gold)" strokeWidth="1.5" strokeDasharray="6 4" />
          <circle cx="140" cy="70" r="24" fill="none" stroke="var(--color-reactor-cyan)" strokeWidth="2" />
          <circle cx="140" cy="70" r="8" fill="var(--color-reactor-cyan)" />
          <line x1="50" y1="70" x2="230" y2="70" stroke="var(--color-titanium)" strokeOpacity="0.2" />
          <line x1="140" y1="12" x2="140" y2="128" stroke="var(--color-titanium)" strokeOpacity="0.2" />
        </svg>
      )}

      {variant === 'telemetry' && (
        <svg viewBox="0 0 280 140" className="relative z-10 h-full w-full" aria-hidden="true">
          <rect x="24" y="24" width="68" height="92" rx="4" fill="var(--color-graphite-elevated)" stroke="var(--color-titanium)" strokeOpacity="0.35" />
          <rect x="108" y="24" width="148" height="40" rx="4" fill="var(--color-graphite-elevated)" stroke="var(--color-reactor-cyan)" strokeOpacity="0.7" />
          <rect x="108" y="76" width="68" height="40" rx="4" fill="var(--color-graphite-elevated)" stroke="var(--color-stark-gold)" strokeOpacity="0.7" />
          <rect x="188" y="76" width="68" height="40" rx="4" fill="var(--color-graphite-elevated)" stroke="var(--color-armor-red)" strokeOpacity="0.8" />
          <line x1="92" y1="44" x2="108" y2="44" stroke="var(--color-reactor-cyan)" strokeWidth="1.5" />
          <line x1="92" y1="96" x2="108" y2="96" stroke="var(--color-stark-gold)" strokeWidth="1.5" />
        </svg>
      )}

      {variant === 'scheduler' && (
        <svg viewBox="0 0 280 140" className="relative z-10 h-full w-full" aria-hidden="true">
          <line x1="28" y1="108" x2="252" y2="108" stroke="var(--color-titanium)" strokeOpacity="0.25" />
          <line x1="28" y1="32" x2="28" y2="108" stroke="var(--color-titanium)" strokeOpacity="0.25" />
          <path
            d="M 28 108 C 68 108, 86 38, 148 38 C 200 38, 224 38, 252 38"
            fill="none"
            stroke="var(--color-reactor-cyan)"
            strokeWidth="2.5"
          />
          <path
            d="M 28 108 L 96 64 L 160 64 L 252 38"
            fill="none"
            stroke="var(--color-stark-gold)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <circle cx="148" cy="38" r="4" fill="var(--color-reactor-cyan)" />
        </svg>
      )}

      {variant === 'shader' && (
        <svg viewBox="0 0 280 140" className="relative z-10 h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="brushedGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--color-graphite-surface)" />
              <stop offset="50%" stopColor="var(--color-titanium)" stopOpacity="0.55" />
              <stop offset="100%" stopColor="var(--color-graphite-surface)" />
            </linearGradient>
          </defs>
          <rect x="40" y="26" width="200" height="88" rx="6" fill="url(#brushedGrad)" stroke="var(--color-titanium)" strokeOpacity="0.4" />
          <line x1="56" y1="52" x2="224" y2="52" stroke="var(--color-reactor-cyan)" strokeOpacity="0.6" />
          <line x1="56" y1="70" x2="224" y2="70" stroke="var(--color-stark-gold)" strokeOpacity="0.65" />
          <line x1="56" y1="88" x2="224" y2="88" stroke="var(--color-porcelain)" strokeOpacity="0.3" />
        </svg>
      )}
    </div>
  );
}
