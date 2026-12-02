import type { CustomThemeConfig, ThemeId } from '../types/dashboard'

export interface ThemeTokens {
  id: ThemeId
  name: string
  description: string
  isDark: boolean
  canvasBg: string
  shellBg: string
  shellBorder: string
  shellShadow: string
  cardBg: string
  cardElevatedBg: string
  cardBorder: string
  cardShadow: string
  textPrimary: string
  textSecondary: string
  textMuted: string
  defaultAccent: string
  pillBg: string
  pillText: string
  timelineTrack: string
  completedBg: string
}

export type PresetThemeId = Exclude<ThemeId, 'custom'>

export const THEMES: Record<PresetThemeId, ThemeTokens> = {
  'voxel-cream': {
    id: 'voxel-cream',
    name: 'Voxel Cream',
    description: 'Pixel-art forest, parchment panels & wooden frames',
    isDark: true,
    canvasBg: '#0b1a2e',
    shellBg: '#102542',
    shellBorder: '#1f5a2a',
    shellShadow: '0 34px 90px -30px rgba(0, 0, 0, 0.85)',
    cardBg: '#f8ebcb',
    cardElevatedBg: '#fff6dd',
    cardBorder: '#8b5a2b',
    cardShadow: '0 8px 0 rgba(0, 0, 0, 0.28)',
    textPrimary: '#2b2118',
    textSecondary: '#6b4a2a',
    textMuted: '#8a6a48',
    defaultAccent: '#5dbb3f',
    pillBg: 'rgba(139, 90, 43, 0.12)',
    pillText: '#5c3a1e',
    timelineTrack: 'rgba(92, 58, 30, 0.35)',
    completedBg: 'rgba(92, 58, 30, 0.06)',
  },
  'editorial-light': {
    id: 'editorial-light',
    name: 'Editorial Light',
    description: 'Warm off-white canvas with crisp white surfaces',
    isDark: false,
    canvasBg: '#F3F3F0',
    shellBg: '#F9F9F7',
    shellBorder: 'rgba(17, 19, 24, 0.08)',
    shellShadow: '0 24px 70px -24px rgba(17, 19, 24, 0.14), 0 2px 10px -2px rgba(17, 19, 24, 0.05)',
    cardBg: '#FFFFFF',
    cardElevatedBg: '#F7F7F5',
    cardBorder: 'rgba(17, 19, 24, 0.08)',
    cardShadow: '0 8px 28px -12px rgba(17, 19, 24, 0.08), 0 1px 3px rgba(17, 19, 24, 0.04)',
    textPrimary: '#111318',
    textSecondary: '#4B5563',
    textMuted: '#8B929E',
    defaultAccent: '#2563EB',
    pillBg: 'rgba(17, 19, 24, 0.05)',
    pillText: '#374151',
    timelineTrack: 'rgba(17, 19, 24, 0.1)',
    completedBg: 'rgba(17, 19, 24, 0.025)',
  },
  'obsidian-dark': {
    id: 'obsidian-dark',
    name: 'Obsidian Control',
    description: 'Deep charcoal control room with high-contrast surfaces',
    isDark: true,
    canvasBg: '#0B0D11',
    shellBg: '#111318',
    shellBorder: 'rgba(255, 255, 255, 0.08)',
    shellShadow: '0 32px 90px -20px rgba(0, 0, 0, 0.75)',
    cardBg: '#171A22',
    cardElevatedBg: '#1E222D',
    cardBorder: 'rgba(255, 255, 255, 0.08)',
    cardShadow: '0 12px 32px -12px rgba(0, 0, 0, 0.5)',
    textPrimary: '#F5F7FA',
    textSecondary: '#A8B0BF',
    textMuted: '#687182',
    defaultAccent: '#3B82F6',
    pillBg: 'rgba(255, 255, 255, 0.07)',
    pillText: '#D1D5DB',
    timelineTrack: 'rgba(255, 255, 255, 0.1)',
    completedBg: 'rgba(255, 255, 255, 0.02)',
  },
  'sustain-emerald': {
    id: 'sustain-emerald',
    name: 'Sustain IQ Emerald',
    description: 'Signature deep slate & crisp emerald event aesthetic',
    isDark: true,
    canvasBg: '#091110',
    shellBg: '#0E1715',
    shellBorder: 'rgba(167, 243, 208, 0.1)',
    shellShadow: '0 32px 90px -20px rgba(0, 0, 0, 0.8)',
    cardBg: '#131F1C',
    cardElevatedBg: '#192925',
    cardBorder: 'rgba(167, 243, 208, 0.1)',
    cardShadow: '0 12px 32px -12px rgba(0, 0, 0, 0.5)',
    textPrimary: '#F2FBF7',
    textSecondary: '#9CC1B5',
    textMuted: '#5D8075',
    defaultAccent: '#10B981',
    pillBg: 'rgba(16, 185, 129, 0.12)',
    pillText: '#A7F3D0',
    timelineTrack: 'rgba(167, 243, 208, 0.12)',
    completedBg: 'rgba(255, 255, 255, 0.02)',
  },
  'linear-lavender': {
    id: 'linear-lavender',
    name: 'Linear Lavender',
    description: 'Precision studio dark with refined indigo-violet accent',
    isDark: true,
    canvasBg: '#0B0B10',
    shellBg: '#111118',
    shellBorder: 'rgba(196, 181, 253, 0.1)',
    shellShadow: '0 32px 90px -20px rgba(0, 0, 0, 0.8)',
    cardBg: '#171722',
    cardElevatedBg: '#1E1E2C',
    cardBorder: 'rgba(196, 181, 253, 0.1)',
    cardShadow: '0 12px 32px -12px rgba(0, 0, 0, 0.5)',
    textPrimary: '#F5F4FA',
    textSecondary: '#A8A6C2',
    textMuted: '#6D6B8A',
    defaultAccent: '#8B5CF6',
    pillBg: 'rgba(139, 92, 246, 0.14)',
    pillText: '#DDD6FE',
    timelineTrack: 'rgba(196, 181, 253, 0.13)',
    completedBg: 'rgba(255, 255, 255, 0.02)',
  },
  'nordic-mist': {
    id: 'nordic-mist',
    name: 'Nordic Mist',
    description: 'Cool alabaster stone with crisp indigo clarity',
    isDark: false,
    canvasBg: '#E9EEF4',
    shellBg: '#F4F7FA',
    shellBorder: 'rgba(15, 23, 42, 0.08)',
    shellShadow: '0 24px 70px -24px rgba(15, 23, 42, 0.14)',
    cardBg: '#FFFFFF',
    cardElevatedBg: '#F1F5F9',
    cardBorder: 'rgba(15, 23, 42, 0.08)',
    cardShadow: '0 8px 24px -10px rgba(15, 23, 42, 0.07)',
    textPrimary: '#0F172A',
    textSecondary: '#475569',
    textMuted: '#94A3B8',
    defaultAccent: '#4F46E5',
    pillBg: 'rgba(15, 23, 42, 0.06)',
    pillText: '#334155',
    timelineTrack: 'rgba(15, 23, 42, 0.1)',
    completedBg: 'rgba(15, 23, 42, 0.025)',
  },
  'midnight-cobalt': {
    id: 'midnight-cobalt',
    name: 'Midnight Cobalt',
    description: 'Deep marine broadcast slate with electric sky highlights',
    isDark: true,
    canvasBg: '#070E1A',
    shellBg: '#0C1626',
    shellBorder: 'rgba(125, 211, 252, 0.1)',
    shellShadow: '0 32px 90px -20px rgba(0, 0, 0, 0.85)',
    cardBg: '#122036',
    cardElevatedBg: '#172945',
    cardBorder: 'rgba(125, 211, 252, 0.1)',
    cardShadow: '0 12px 32px -12px rgba(0, 0, 0, 0.55)',
    textPrimary: '#F0F7FF',
    textSecondary: '#9CB4D4',
    textMuted: '#5C7699',
    defaultAccent: '#0EA5E9',
    pillBg: 'rgba(14, 165, 233, 0.14)',
    pillText: '#BAE6FD',
    timelineTrack: 'rgba(125, 211, 252, 0.14)',
    completedBg: 'rgba(255, 255, 255, 0.02)',
  },
  'warm-terracotta': {
    id: 'warm-terracotta',
    name: 'Warm Sandstone',
    description: 'Soft ivory linen with sunlit terracotta editorial accent',
    isDark: false,
    canvasBg: '#EFEAE2',
    shellBg: '#F8F4EE',
    shellBorder: 'rgba(41, 37, 36, 0.09)',
    shellShadow: '0 24px 70px -24px rgba(41, 37, 36, 0.14)',
    cardBg: '#FFFDF9',
    cardElevatedBg: '#F5EFE6',
    cardBorder: 'rgba(41, 37, 36, 0.08)',
    cardShadow: '0 8px 24px -10px rgba(41, 37, 36, 0.07)',
    textPrimary: '#1C1917',
    textSecondary: '#57534E',
    textMuted: '#A8A29E',
    defaultAccent: '#EA580C',
    pillBg: 'rgba(28, 25, 23, 0.06)',
    pillText: '#44403C',
    timelineTrack: 'rgba(28, 25, 23, 0.1)',
    completedBg: 'rgba(28, 25, 23, 0.025)',
  },
  'monochrome-ink': {
    id: 'monochrome-ink',
    name: 'Monochrome Ink',
    description: 'Pure architectural zinc & crisp high-contrast white',
    isDark: true,
    canvasBg: '#09090B',
    shellBg: '#101013',
    shellBorder: 'rgba(255, 255, 255, 0.09)',
    shellShadow: '0 32px 90px -20px rgba(0, 0, 0, 0.85)',
    cardBg: '#18181B',
    cardElevatedBg: '#222226',
    cardBorder: 'rgba(255, 255, 255, 0.09)',
    cardShadow: '0 12px 32px -12px rgba(0, 0, 0, 0.55)',
    textPrimary: '#FAFAFA',
    textSecondary: '#A1A1AA',
    textMuted: '#71717A',
    defaultAccent: '#E4E4E7',
    pillBg: 'rgba(255, 255, 255, 0.08)',
    pillText: '#E4E4E7',
    timelineTrack: 'rgba(255, 255, 255, 0.12)',
    completedBg: 'rgba(255, 255, 255, 0.025)',
  },
}

export const DEFAULT_CUSTOM_THEME: CustomThemeConfig = {
  mode: 'dark',
  canvasBg: '#0E1218',
  shellBg: '#141922',
  cardBg: '#1B2230',
  textPrimary: '#F8FAFC',
}

function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const clean = hex.replace('#', '').trim()
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return null
  return {
    r: Number.parseInt(clean.slice(0, 2), 16),
    g: Number.parseInt(clean.slice(2, 4), 16),
    b: Number.parseInt(clean.slice(4, 6), 16),
  }
}

function mixHex(hexA: string, hexB: string, weightB: number): string {
  const a = hexToRgb(hexA)
  const b = hexToRgb(hexB)
  if (!a || !b) return hexA
  const wA = 1 - weightB
  const r = Math.round(a.r * wA + b.r * weightB)
  const g = Math.round(a.g * wA + b.g * weightB)
  const bl = Math.round(a.b * wA + b.b * weightB)
  return `#${[r, g, bl].map((v) => v.toString(16).padStart(2, '0')).join('')}`
}

function rgba(hex: string, alpha: number, fallback: string): string {
  const rgb = hexToRgb(hex)
  if (!rgb) return fallback
  return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha})`
}

export function buildCustomThemeTokens(
  config: CustomThemeConfig | null | undefined,
): ThemeTokens {
  const cfg = config ?? DEFAULT_CUSTOM_THEME
  const isDark = cfg.mode === 'dark'
  const surfaceTarget = isDark ? '#FFFFFF' : '#000000'
  const cardElevatedBg = mixHex(cfg.cardBg, surfaceTarget, isDark ? 0.06 : 0.04)

  return {
    id: 'custom',
    name: 'Custom Studio',
    description: 'Admin-defined custom color palette',
    isDark,
    canvasBg: cfg.canvasBg,
    shellBg: cfg.shellBg,
    shellBorder: rgba(cfg.textPrimary, isDark ? 0.1 : 0.09, 'rgba(128,128,128,0.15)'),
    shellShadow: isDark
      ? '0 32px 90px -20px rgba(0, 0, 0, 0.8)'
      : '0 24px 70px -24px rgba(17, 19, 24, 0.14)',
    cardBg: cfg.cardBg,
    cardElevatedBg,
    cardBorder: rgba(cfg.textPrimary, isDark ? 0.1 : 0.09, 'rgba(128,128,128,0.14)'),
    cardShadow: isDark
      ? '0 12px 32px -12px rgba(0, 0, 0, 0.5)'
      : '0 8px 28px -12px rgba(17, 19, 24, 0.08)',
    textPrimary: cfg.textPrimary,
    textSecondary: rgba(cfg.textPrimary, 0.72, cfg.textPrimary),
    textMuted: rgba(cfg.textPrimary, 0.48, cfg.textPrimary),
    defaultAccent: '#3B82F6',
    pillBg: rgba(cfg.textPrimary, isDark ? 0.08 : 0.06, 'rgba(128,128,128,0.1)'),
    pillText: rgba(cfg.textPrimary, 0.85, cfg.textPrimary),
    timelineTrack: rgba(cfg.textPrimary, 0.14, 'rgba(128,128,128,0.18)'),
    completedBg: rgba(cfg.textPrimary, 0.03, 'rgba(128,128,128,0.04)'),
  }
}

export function getThemeTokens(
  themeId?: string,
  customTheme?: CustomThemeConfig | null,
): ThemeTokens {
  if (themeId === 'custom') {
    return buildCustomThemeTokens(customTheme)
  }
  if (themeId && themeId in THEMES) {
    return THEMES[themeId as PresetThemeId]
  }
  return THEMES['voxel-cream']
}

export const ACCENT_PRESETS = [
  { label: 'Voxel Lime', value: '#5DBB3F' },
  { label: 'Electric Blue', value: '#2563EB' },
  { label: 'Sky', value: '#0EA5E9' },
  { label: 'Emerald', value: '#10B981' },
  { label: 'Lavender', value: '#8B5CF6' },
  { label: 'Indigo', value: '#4F46E5' },
  { label: 'Terracotta', value: '#EA580C' },
  { label: 'Amber', value: '#D97706' },
  { label: 'Rose', value: '#E11D48' },
]
