/**
 * Shared voxel cube palette used by the pixel-art icon set.
 * Extracted into its own module so fast-refresh files only export components.
 */
export const CUBE_TONES = {
  grass: { top: '#9be564', left: '#5dbb3f', right: '#3f8d2b', outline: '#1d4d16' },
  gold: { top: '#ffe680', left: '#f5c518', right: '#b8890b', outline: '#5c3a04' },
  sky: { top: '#c9efff', left: '#6cc4ee', right: '#3f9ac4', outline: '#1a5678' },
  wood: { top: '#cfa06b', left: '#8b5a2b', right: '#5c3a1e', outline: '#351f0d' },
  berry: { top: '#ffb3c1', left: '#e8577a', right: '#a82f4d', outline: '#571226' },
  stone: { top: '#e2e8f0', left: '#9aa6b2', right: '#6b7684', outline: '#333b45' },
  emerald: { top: '#a7f3d0', left: '#34d399', right: '#059669', outline: '#064e3b' },
} as const

export type CubeTone = keyof typeof CUBE_TONES
