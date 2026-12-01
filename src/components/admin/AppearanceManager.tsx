import { useEffect, useState } from 'react'
import { AlertTriangle, Check, Palette, RotateCcw, Sliders } from 'lucide-react'
import { resetDashboardToDefaults } from '../../lib/dashboardApi'
import {
  ACCENT_PRESETS,
  DEFAULT_CUSTOM_THEME,
  THEMES,
  buildCustomThemeTokens,
} from '../../lib/themes'
import type { CustomThemeConfig, DashboardState, ThemeId } from '../../types/dashboard'

interface AppearanceManagerProps {
  state: DashboardState
  onUpdateState: (patch: Partial<Omit<DashboardState, 'id'>>) => Promise<void>
  onNotify: (msg: string, tone?: 'success' | 'error') => void
}

function MiniThemePreview({
  canvasBg,
  shellBg,
  cardBg,
  accent,
}: {
  canvasBg: string
  shellBg: string
  cardBg: string
  accent: string
}) {
  return (
    <div
      className="w-full h-14 rounded-xl p-1.5 flex items-stretch gap-1 border border-black/10"
      style={{ backgroundColor: canvasBg }}
    >
      <div
        className="w-full h-full rounded-lg p-1 grid grid-cols-3 gap-1"
        style={{ backgroundColor: shellBg }}
      >
        <div className="col-span-2 flex flex-col gap-1">
          <div className="flex-1 rounded-[4px]" style={{ backgroundColor: cardBg }} />
          <div
            className="h-3 rounded-[4px] flex items-center px-1"
            style={{ backgroundColor: cardBg }}
          >
            <span className="w-3 h-1 rounded-full" style={{ backgroundColor: accent }} />
          </div>
        </div>
        <div
          className="col-span-1 rounded-[4px] p-1 flex flex-col gap-1"
          style={{ backgroundColor: cardBg }}
        >
          <span className="w-full h-1 rounded-full opacity-40" style={{ backgroundColor: accent }} />
          <span className="w-2/3 h-1 rounded-full opacity-25" style={{ backgroundColor: accent }} />
        </div>
      </div>
    </div>
  )
}

export function AppearanceManager({
  state,
  onUpdateState,
  onNotify,
}: AppearanceManagerProps) {
  const [title, setTitle] = useState(state.event_title)
  const [subtitle, setSubtitle] = useState(state.event_subtitle)
  const [customDraft, setCustomDraft] = useState<CustomThemeConfig>(
    state.custom_theme ?? DEFAULT_CUSTOM_THEME,
  )
  const [accentInput, setAccentInput] = useState(state.accent_color)
  const [confirmReset, setConfirmReset] = useState(false)
  const [resetting, setResetting] = useState(false)

  useEffect(() => {
    setTitle(state.event_title)
    setSubtitle(state.event_subtitle)
  }, [state.event_title, state.event_subtitle])

  useEffect(() => {
    if (state.custom_theme) {
      setCustomDraft(state.custom_theme)
    }
  }, [state.custom_theme])

  useEffect(() => {
    setAccentInput(state.accent_color)
  }, [state.accent_color])

  const handleReset = async () => {
    setResetting(true)
    try {
      await resetDashboardToDefaults()
      setConfirmReset(false)
      onNotify('Dashboard restored to factory defaults.')
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Failed to reset dashboard.', 'error')
    } finally {
      setResetting(false)
    }
  }

  const updateCustomField = async (patch: Partial<CustomThemeConfig>) => {
    const next = { ...customDraft, ...patch }
    setCustomDraft(next)
    if (state.theme === 'custom') {
      await onUpdateState({ theme: 'custom', custom_theme: next })
    }
  }

  const customPreview = buildCustomThemeTokens(customDraft)

  return (
    <div className="space-y-6">
      {/* Event Identity */}
      <div className="rounded-2xl bg-[#161922] border border-white/10 p-5 space-y-4">
        <h2 className="text-base font-semibold text-white">Event Identity</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1.5">Event Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-xl bg-[#0D0F15] border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1.5">Event Subtitle</label>
            <input
              type="text"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              className="w-full rounded-xl bg-[#0D0F15] border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>
        <button
          type="button"
          onClick={() =>
            void onUpdateState({ event_title: title, event_subtitle: subtitle }).then(() =>
              onNotify('Event branding updated.'),
            )
          }
          className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white transition cursor-pointer"
        >
          Save Identity
        </button>
      </div>

      {/* Visual Theme Gallery */}
      <div className="rounded-2xl bg-[#161922] border border-white/10 p-5 space-y-5">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2">
            <Palette className="w-4 h-4 text-blue-400" />
            <div>
              <h2 className="text-base font-semibold text-white">Visual Theme Gallery</h2>
              <p className="text-xs text-zinc-400">
                Choose a curated event theme or craft a custom color palette for all displays.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {Object.values(THEMES).map((t) => {
            const active = state.theme === t.id
            return (
              <button
                key={t.id}
                type="button"
                onClick={() =>
                  void onUpdateState({
                    theme: t.id as ThemeId,
                    accent_color: t.defaultAccent,
                  }).then(() => onNotify(`Applied ${t.name} theme.`))
                }
                className={`text-left rounded-2xl p-3 border transition cursor-pointer space-y-2.5 ${
                  active
                    ? 'border-blue-500 bg-blue-500/10 ring-1 ring-blue-500/40'
                    : 'border-white/10 bg-[#0D0F15] hover:border-white/25'
                }`}
              >
                <MiniThemePreview
                  canvasBg={t.canvasBg}
                  shellBg={t.shellBg}
                  cardBg={t.cardBg}
                  accent={t.defaultAccent}
                />
                <div className="flex items-center justify-between gap-2 px-0.5">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-semibold text-white">{t.name}</span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/5 text-zinc-400">
                        {t.isDark ? 'Dark' : 'Light'}
                      </span>
                    </div>
                    <p className="text-[11px] text-zinc-400 mt-0.5">{t.description}</p>
                  </div>
                  {active && (
                    <span className="w-5 h-5 rounded-full bg-blue-500 text-white flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3" />
                    </span>
                  )}
                </div>
              </button>
            )
          })}

          {/* Custom Theme Card */}
          <button
            type="button"
            onClick={() =>
              void onUpdateState({
                theme: 'custom',
                custom_theme: customDraft,
              }).then(() => onNotify('Switched to Custom Studio theme.'))
            }
            className={`sm:col-span-2 text-left rounded-2xl p-3 border transition cursor-pointer space-y-2.5 ${
              state.theme === 'custom'
                ? 'border-blue-500 bg-blue-500/10 ring-1 ring-blue-500/40'
                : 'border-white/10 bg-[#0D0F15] hover:border-white/25'
            }`}
          >
            <MiniThemePreview
              canvasBg={customPreview.canvasBg}
              shellBg={customPreview.shellBg}
              cardBg={customPreview.cardBg}
              accent={state.accent_color}
            />
            <div className="flex items-center justify-between px-0.5">
              <div>
                <div className="flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5 text-blue-400" />
                  <span className="text-xs font-semibold text-white">Custom Theme Studio</span>
                </div>
                <p className="text-[11px] text-zinc-400 mt-0.5">
                  Pick your own background, container, card surface, and text colors below.
                </p>
              </div>
              {state.theme === 'custom' && (
                <span className="w-5 h-5 rounded-full bg-blue-500 text-white flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3" />
                </span>
              )}
            </div>
          </button>
        </div>

        {/* Custom Color Controls */}
        <div className="rounded-xl bg-[#0D0F15] border border-white/10 p-4 space-y-4">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <span className="text-xs font-semibold text-white">Custom Palette Builder</span>
            <div className="inline-flex rounded-lg bg-[#161922] border border-white/10 p-0.5">
              {(['light', 'dark'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() =>
                    void updateCustomField({
                      mode,
                      ...(mode === 'light'
                        ? {
                            canvasBg: '#F3F3F0',
                            shellBg: '#F9F9F7',
                            cardBg: '#FFFFFF',
                            textPrimary: '#111318',
                          }
                        : {
                            canvasBg: '#0E1218',
                            shellBg: '#141922',
                            cardBg: '#1B2230',
                            textPrimary: '#F8FAFC',
                          }),
                    })
                  }
                  className={`px-2.5 py-1 rounded-md text-[11px] font-semibold capitalize transition cursor-pointer ${
                    customDraft.mode === mode
                      ? 'bg-blue-600 text-white'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {mode} Base
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {(
              [
                { key: 'canvasBg', label: 'Outer Canvas' },
                { key: 'shellBg', label: 'Main Frame' },
                { key: 'cardBg', label: 'Card Surface' },
                { key: 'textPrimary', label: 'Primary Text' },
              ] as const
            ).map(({ key, label }) => (
              <div key={key} className="space-y-1">
                <label className="block text-[11px] text-zinc-400">{label}</label>
                <div className="flex items-center gap-2 rounded-lg bg-[#161922] border border-white/10 px-2 py-1.5">
                  <input
                    type="color"
                    value={customDraft[key]}
                    onChange={(e) => void updateCustomField({ [key]: e.target.value })}
                    className="w-6 h-6 rounded cursor-pointer bg-transparent border-0 p-0"
                  />
                  <input
                    type="text"
                    value={customDraft[key]}
                    onChange={(e) => {
                      const v = e.target.value
                      setCustomDraft((prev) => ({ ...prev, [key]: v }))
                      if (/^#[0-9a-fA-F]{6}$/.test(v) && state.theme === 'custom') {
                        void onUpdateState({
                          theme: 'custom',
                          custom_theme: { ...customDraft, [key]: v },
                        })
                      }
                    }}
                    className="w-full bg-transparent text-[11px] font-tabular text-zinc-200 focus:outline-none"
                  />
                </div>
              </div>
            ))}
          </div>

          {state.theme !== 'custom' && (
            <button
              type="button"
              onClick={() =>
                void onUpdateState({
                  theme: 'custom',
                  custom_theme: customDraft,
                }).then(() => onNotify('Applied custom color theme.'))
              }
              className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white transition cursor-pointer"
            >
              Apply Custom Theme
            </button>
          )}
        </div>

        {/* Accent Color (presets + custom color picker) */}
        <div className="pt-2 border-t border-white/10 space-y-2.5">
          <label className="block text-xs font-medium text-zinc-400">
            Accent Color (works with any theme)
          </label>
          <div className="flex flex-wrap items-center gap-2">
            {ACCENT_PRESETS.map((preset) => (
              <button
                key={preset.value}
                type="button"
                onClick={() =>
                  void onUpdateState({ accent_color: preset.value }).then(() =>
                    onNotify(`Accent set to ${preset.label}.`),
                  )
                }
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs border transition cursor-pointer ${
                  state.accent_color.toLowerCase() === preset.value.toLowerCase()
                    ? 'border-white/40 bg-white/10 text-white'
                    : 'border-white/10 bg-[#0D0F15] text-zinc-400 hover:text-white'
                }`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: preset.value }}
                />
                <span>{preset.label}</span>
              </button>
            ))}

            {/* Custom Accent Color Picker */}
            <div className="inline-flex items-center gap-2 rounded-xl bg-[#0D0F15] border border-white/10 px-2.5 py-1">
              <input
                type="color"
                aria-label="Custom accent color"
                value={/^#[0-9a-fA-F]{6}$/.test(accentInput) ? accentInput : '#2563EB'}
                onChange={(e) => {
                  const val = e.target.value
                  setAccentInput(val)
                  void onUpdateState({ accent_color: val })
                }}
                className="w-5 h-5 rounded cursor-pointer bg-transparent border-0 p-0"
              />
              <input
                type="text"
                aria-label="Custom accent hex"
                value={accentInput}
                onChange={(e) => {
                  const val = e.target.value
                  setAccentInput(val)
                  if (/^#[0-9a-fA-F]{6}$/.test(val)) {
                    void onUpdateState({ accent_color: val })
                  }
                }}
                className="w-16 bg-transparent text-xs font-tabular text-zinc-200 focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Display Behavior Toggles */}
      <div className="rounded-2xl bg-[#161922] border border-white/10 p-5 space-y-3">
        <h2 className="text-base font-semibold text-white">Display Safeguards</h2>
        <label className="flex items-center justify-between gap-4 py-1 cursor-pointer">
          <div>
            <p className="text-xs font-medium text-white">Show Live IST Clock</p>
            <p className="text-[11px] text-zinc-400">
              Displays synchronized Asia/Kolkata time inside the timer panel.
            </p>
          </div>
          <input
            type="checkbox"
            checked={state.show_ist_clock}
            onChange={(e) => void onUpdateState({ show_ist_clock: e.target.checked })}
            className="rounded accent-blue-500"
          />
        </label>
        <label className="flex items-center justify-between gap-4 py-1 cursor-pointer">
          <div>
            <p className="text-xs font-medium text-white">Presentation Navigation Lock</p>
            <p className="text-[11px] text-zinc-400">
              Prompts before closing or navigating away from the /display projector tab.
            </p>
          </div>
          <input
            type="checkbox"
            checked={state.presentation_lock}
            onChange={(e) => void onUpdateState({ presentation_lock: e.target.checked })}
            className="rounded accent-blue-500"
          />
        </label>
      </div>

      {/* Dashboard Reset */}
      <div className="rounded-2xl bg-rose-950/20 border border-rose-500/20 p-5 space-y-3">
        <div className="flex items-center gap-2 text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          <h2 className="text-sm font-semibold">Reset Dashboard</h2>
        </div>
        <p className="text-xs text-zinc-400">
          Restores default slides, default 24-hour itinerary, resets timer to 24:00:00 standby, and clears announcements.
        </p>

        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-xs font-semibold text-rose-300 transition cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Dashboard to Defaults</span>
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={resetting}
              onClick={() => void handleReset()}
              className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-xs font-semibold text-white cursor-pointer"
            >
              {resetting ? 'Resetting...' : 'Confirm Full Reset'}
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-zinc-300 cursor-pointer"
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
