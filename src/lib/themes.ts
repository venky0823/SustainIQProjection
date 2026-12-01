import type { ThemeId } from '../types/dashboard'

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

export const THEMES: Record<ThemeId, ThemeTokens> = {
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
}

export function getThemeTokens(themeId?: string): ThemeTokens {
  if (themeId && themeId in THEMES) {
    return THEMES[themeId as ThemeId]
  }
  return THEMES['editorial-light']
}

export const ACCENT_PRESETS = [
  { label: 'Electric Blue', value: '#2563EB' },
  { label: 'Emerald', value: '#10B981' },
  { label: 'Lavender', value: '#8B5CF6' },
  { label: 'Indigo', value: '#4F46E5' },
  { label: 'Amber', value: '#D97706' },
  { label: 'Rose', value: '#E11D48' },
]
