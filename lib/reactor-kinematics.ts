export type ReactorMode = 'nominal' | 'exploded' | 'static';

export interface ReactorTelemetryState {
  scrollProgress: number; // 0..1
  pointerX: number; // -1..1
  pointerY: number; // -1..1
  explodedFactor: number; // 0..1
  reducedMotion: boolean;
}

export interface ReactorLayerOffsets {
  outerHousingZ: number;
  turbineRingZ: number;
  coilAssemblyZ: number;
  innerCoreZ: number;
  cameraX: number;
  cameraY: number;
  cameraZ: number;
  parallaxRotX: number;
  parallaxRotY: number;
}

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(1, Math.max(0, value));
}

export function clampSignedUnit(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(1, Math.max(-1, value));
}

export function dampValue(
  current: number,
  target: number,
  lambda: number,
  deltaSeconds: number
): number {
  const safeDelta = Math.max(0, Math.min(deltaSeconds, 0.1));
  return current + (target - current) * (1 - Math.exp(-lambda * safeDelta));
}

export function computeReactorOffsets(
  state: ReactorTelemetryState
): ReactorLayerOffsets {
  const scroll = clamp01(state.scrollProgress);
  const exploded = clamp01(state.explodedFactor);
  const px = state.reducedMotion ? 0 : clampSignedUnit(state.pointerX);
  const py = state.reducedMotion ? 0 : clampSignedUnit(state.pointerY);

  // Subtle scroll-linked mechanical separation + explicit exploded-view inspection
  const separation = exploded * 1.15 + scroll * 0.25;

  return {
    outerHousingZ: -separation * 0.45,
    turbineRingZ: separation * 0.14,
    coilAssemblyZ: separation * 0.52,
    innerCoreZ: separation * 0.92,
    cameraX: 0.55 + exploded * 1.25 + scroll * 0.35,
    cameraY: 0.32 + scroll * 0.45 + exploded * 0.25,
    cameraZ: 6.35 - scroll * 0.45 + exploded * 0.85,
    parallaxRotX: py === 0 ? 0 : -py * 0.18,
    parallaxRotY: px === 0 ? 0 : px * 0.24,
  };
}

export function isSoftwareWebGLRendererName(rendererString: string): boolean {
  return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererString);
}

export function getModeTargetExplodedFactor(mode: ReactorMode): number {
  if (mode === 'exploded') return 1;
  return 0;
}
