import type { GraphicsProfile, ResolvedGraphicsProfile } from '@/types/domain';

let cachedWebGL: boolean | null = null;

export function isWebGLAvailable(): boolean {
  if (cachedWebGL !== null) return cachedWebGL;
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext('webgl', { failIfMajorPerformanceCaveat: false });
    cachedWebGL = Boolean(gl);
    if (gl && 'getExtension' in gl) {
      const lose = (gl as WebGLRenderingContext).getExtension('WEBGL_lose_context');
      lose?.loseContext();
    }
  } catch {
    cachedWebGL = false;
  }
  return cachedWebGL;
}

export function resolveGraphicsProfile(profile: GraphicsProfile): ResolvedGraphicsProfile {
  if (profile !== 'auto') return profile;
  if (typeof navigator === 'undefined') return 'balanced';
  const nav = navigator as Navigator & { deviceMemory?: number };
  const cores = nav.hardwareConcurrency ?? 4;
  const mem = nav.deviceMemory ?? 4;
  const isTouchSmall = typeof window !== 'undefined' && window.innerWidth < 640;
  if (mem <= 2 || cores <= 2) return 'eco';
  if (isTouchSmall) return 'balanced';
  if (mem >= 8 && cores >= 8) return 'ultra';
  return 'balanced';
}

export function graphicsDpr(profile: ResolvedGraphicsProfile): [number, number] {
  if (profile === 'eco') return [1, 1];
  if (profile === 'balanced') return [1, 1.5];
  return [1, 2];
}

export function assetUrl(relativePath: string): string {
  const clean = relativePath.replace(/^\/+/, '');
  const base = import.meta.env.BASE_URL || './';
  return `${base.endsWith('/') ? base : `${base}/`}${clean}`;
}
