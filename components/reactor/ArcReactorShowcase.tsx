'use client';

import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { Eye, Layers, RotateCcw } from 'lucide-react';
import {
  ReactorMode,
  getModeTargetExplodedFactor,
} from '@/lib/reactor-kinematics';
import { ArcReactorStaticFallback } from './ArcReactorStaticFallback';

const ArcReactorCanvas = dynamic(
  () => import('./ArcReactorCanvas').then((mod) => mod.ArcReactorCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center rounded-xl border border-titanium/15 bg-graphite-elevated">
        <span className="font-mono text-xs text-titanium-muted">
          Initializing reactor viewport…
        </span>
      </div>
    ),
  }
);

export function ArcReactorShowcase() {
  const [mode, setMode] = useState<ReactorMode>('nominal');
  const [explodedFactor, setExplodedFactor] = useState<number>(0);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);
  const [webglUnavailable, setWebglUnavailable] = useState<boolean>(false);
  const [controlsCollapsed, setControlsCollapsed] = useState<boolean>(false);
  const scrollProgressRef = useRef<number>(0);

  useEffect(() => {
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => {
      setReducedMotion(mql.matches);
    };
    updatePreference();
    mql.addEventListener('change', updatePreference);

    const handleScroll = () => {
      const hero = document.getElementById('reactor-showcase');
      if (!hero) return;
      const rect = hero.getBoundingClientRect();
      const progress = Math.min(
        1,
        Math.max(0, -rect.top / Math.max(rect.height, 1))
      );
      scrollProgressRef.current = progress;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      mql.removeEventListener('change', updatePreference);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleModeChange = (nextMode: ReactorMode) => {
    setMode(nextMode);
    if (nextMode === 'nominal') {
      setExplodedFactor(getModeTargetExplodedFactor('nominal'));
    } else if (nextMode === 'exploded') {
      setExplodedFactor(getModeTargetExplodedFactor('exploded'));
    }
  };

  const handleSliderChange = (value: number) => {
    setExplodedFactor(value);
    if (mode !== 'static') {
      setMode(value > 0.1 ? 'exploded' : 'nominal');
    }
  };

  const showStaticFallback = webglUnavailable || mode === 'static' || reducedMotion;
  const fallbackReason = webglUnavailable
    ? 'webgl-unavailable'
    : reducedMotion
      ? 'reduced-motion'
      : 'static-mode';

  return (
    <div
      className="relative flex h-[400px] w-full flex-col justify-between overflow-hidden rounded-xl border border-titanium/15 bg-graphite-elevated lg:h-[540px]"
      data-reactor-mode={showStaticFallback ? 'static' : mode}
      data-webgl-status={webglUnavailable ? 'unavailable' : 'active'}
    >
      {/* Main 3D or Static Schematic Viewport */}
      <div className="relative h-full w-full flex-1">
        {showStaticFallback ? (
          <ArcReactorStaticFallback
            explodedFactor={explodedFactor}
            reason={fallbackReason}
          />
        ) : (
          <ArcReactorCanvas
            explodedFactor={explodedFactor}
            scrollProgressRef={scrollProgressRef}
            reducedMotion={reducedMotion}
            onWebGLUnavailable={() => setWebglUnavailable(true)}
          />
        )}
      </div>

      {/* Compact Collapsible Bottom Control Dock (Solid/RGBA, zero backdrop-blur over WebGL) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-3 z-20 flex flex-col items-center px-3">
        <button
          type="button"
          onClick={() => setControlsCollapsed((prev) => !prev)}
          aria-expanded={!controlsCollapsed}
          aria-label={controlsCollapsed ? 'Show reactor controls' : 'Hide reactor controls'}
          className="pointer-events-auto mb-1.5 inline-flex items-center gap-1.5 rounded-md border border-titanium/20 bg-[#10151D]/95 px-2.5 py-1 font-mono text-[11px] text-titanium-muted transition-colors hover:border-reactor-cyan/50 hover:text-porcelain"
        >
          <Eye className="h-3.5 w-3.5 text-reactor-cyan" aria-hidden="true" />
          <span>{controlsCollapsed ? 'Show Controls' : 'Hide Controls'}</span>
        </button>

        {!controlsCollapsed && (
          <div className="pointer-events-auto flex w-full max-w-[500px] flex-wrap items-center justify-between gap-3 rounded-lg border border-titanium/20 bg-[#10151D]/95 px-3 py-2 shadow-lg">
            <div className="flex items-center gap-1 rounded-md bg-graphite-surface p-1" role="group" aria-label="Reactor view mode">
              <button
                type="button"
                onClick={() => handleModeChange('nominal')}
                className={`whitespace-nowrap shrink-0 rounded px-2.5 py-1 text-xs font-medium transition-colors ${
                  !showStaticFallback && mode === 'nominal'
                    ? 'bg-porcelain text-graphite'
                    : 'text-titanium-muted hover:text-porcelain'
                }`}
              >
                Nominal
              </button>
              <button
                type="button"
                onClick={() => handleModeChange('exploded')}
                className={`whitespace-nowrap shrink-0 rounded px-2.5 py-1 text-xs font-medium transition-colors ${
                  !showStaticFallback && mode === 'exploded'
                    ? 'bg-porcelain text-graphite'
                    : 'text-titanium-muted hover:text-porcelain'
                }`}
              >
                Exploded
              </button>
              <button
                type="button"
                onClick={() => handleModeChange('static')}
                className={`whitespace-nowrap shrink-0 rounded px-2.5 py-1 text-xs font-medium transition-colors ${
                  showStaticFallback
                    ? 'bg-reactor-cyan text-graphite font-semibold'
                    : 'text-titanium-muted hover:text-porcelain'
                }`}
              >
                Blueprint
              </button>
            </div>

            <div className="flex flex-1 items-center gap-2 min-w-[150px]">
              <Layers className="h-3.5 w-3.5 shrink-0 text-stark-gold" aria-hidden="true" />
              <label htmlFor="reactor-explode-slider" className="sr-only">
                Exploded assembly separation
              </label>
              <input
                id="reactor-explode-slider"
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={explodedFactor}
                onChange={(e) => handleSliderChange(Number(e.target.value))}
                className="h-1.5 w-full cursor-pointer accent-reactor-cyan"
              />
              <span className="w-9 text-right font-mono text-[11px] tabular-nums text-titanium">
                {Math.round(explodedFactor * 100)}%
              </span>
              {explodedFactor > 0 && (
                <button
                  type="button"
                  onClick={() => handleModeChange('nominal')}
                  aria-label="Reset assembly separation"
                  className="rounded p-1 text-titanium-muted transition-colors hover:text-porcelain"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
