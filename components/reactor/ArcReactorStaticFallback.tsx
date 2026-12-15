'use client';

import React from 'react';

interface ArcReactorStaticFallbackProps {
  explodedFactor: number;
  reason?: 'reduced-motion' | 'webgl-unavailable' | 'static-mode';
}

export function ArcReactorStaticFallback({
  explodedFactor,
  reason = 'static-mode',
}: ArcReactorStaticFallbackProps) {
  const ringScale = 1 + explodedFactor * 0.08;
  const innerOffset = explodedFactor * 10;

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-xl border border-titanium/15 bg-graphite-elevated p-6"
      data-testid="reactor-static-fallback"
      data-fallback-reason={reason}
      role="img"
      aria-label="Precision 2D technical cutaway schematic of the Mark IX mechanical arc reactor"
    >
      <div className="industrial-grid pointer-events-none absolute inset-0 opacity-60" />

      <svg
        viewBox="0 0 420 420"
        className="relative z-10 h-full max-h-[360px] w-full max-w-[360px]"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--color-reactor-cyan)" stopOpacity="0.45" />
            <stop offset="55%" stopColor="var(--color-reactor-cyan)" stopOpacity="0.12" />
            <stop offset="100%" stopColor="var(--color-graphite)" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="210" cy="210" r="185" fill="url(#coreGlow)" />

        {/* Technical crosshair axes */}
        <line x1="20" y1="210" x2="400" y2="210" stroke="var(--color-titanium)" strokeOpacity="0.18" strokeDasharray="4 4" />
        <line x1="210" y1="20" x2="210" y2="400" stroke="var(--color-titanium)" strokeOpacity="0.18" strokeDasharray="4 4" />

        {/* Outer Titanium Assembly */}
        <g transform={`translate(210 210) scale(${ringScale}) translate(-210 -210)`}>
          <circle
            cx="210"
            cy="210"
            r="164"
            fill="none"
            stroke="var(--color-titanium)"
            strokeWidth="2.5"
            strokeOpacity="0.7"
          />
          <circle
            cx="210"
            cy="210"
            r="148"
            fill="none"
            stroke="var(--color-titanium)"
            strokeWidth="1"
            strokeDasharray="12 6"
            strokeOpacity="0.45"
          />
          {Array.from({ length: 12 }).map((_, idx) => {
            const angle = (idx * 30 * Math.PI) / 180;
            const x1 = 210 + Math.cos(angle) * 144;
            const y1 = 210 + Math.sin(angle) * 144;
            const x2 = 210 + Math.cos(angle) * 166;
            const y2 = 210 + Math.sin(angle) * 166;
            const accent = idx % 3 === 0;
            return (
              <line
                key={idx}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={accent ? 'var(--color-armor-red)' : 'var(--color-titanium)'}
                strokeWidth={accent ? '4' : '2'}
                strokeOpacity={accent ? '0.9' : '0.6'}
              />
            );
          })}
        </g>

        {/* Secondary Counter-Rotating Gold Turbine */}
        <g transform={`translate(${innerOffset * 0.4} ${-innerOffset * 0.2})`}>
          <circle
            cx="210"
            cy="210"
            r="122"
            fill="none"
            stroke="var(--color-stark-gold)"
            strokeWidth="2"
            strokeOpacity="0.85"
          />
          <circle
            cx="210"
            cy="210"
            r="108"
            fill="none"
            stroke="var(--color-stark-gold)"
            strokeWidth="1"
            strokeDasharray="6 6"
            strokeOpacity="0.55"
          />
          {Array.from({ length: 10 }).map((_, idx) => {
            const angle = (idx * 36 * Math.PI) / 180;
            const cx = 210 + Math.cos(angle) * 115;
            const cy = 210 + Math.sin(angle) * 115;
            return (
              <rect
                key={idx}
                x={cx - 7}
                y={cy - 4}
                width="14"
                height="8"
                rx="1.5"
                fill="var(--color-graphite-elevated)"
                stroke="var(--color-stark-gold)"
                strokeWidth="1.5"
                transform={`rotate(${idx * 36 + 90} ${cx} ${cy})`}
              />
            );
          })}
        </g>

        {/* Inner Core & Containment Iris */}
        <g transform={`translate(${innerOffset} ${-innerOffset * 0.4})`}>
          <circle
            cx="210"
            cy="210"
            r="68"
            fill="var(--color-graphite)"
            stroke="var(--color-reactor-cyan)"
            strokeWidth="2.5"
          />
          <circle
            cx="210"
            cy="210"
            r="46"
            fill="var(--color-reactor-cyan)"
            fillOpacity="0.16"
            stroke="var(--color-reactor-cyan)"
            strokeWidth="1.5"
          />
          <polygon
            points="210,174 241,228 179,228"
            fill="none"
            stroke="var(--color-porcelain)"
            strokeWidth="1.5"
            strokeOpacity="0.8"
          />
          <circle cx="210" cy="210" r="14" fill="var(--color-reactor-cyan)" />
        </g>
      </svg>

      <div className="technical-meta absolute bottom-4 left-4 right-4 flex items-center justify-between text-titanium-muted">
        <span>MARK IX SCHEMATIC · STATIC MODE</span>
        <span>SEPARATION {Math.round(explodedFactor * 100)}%</span>
      </div>
    </div>
  );
}
