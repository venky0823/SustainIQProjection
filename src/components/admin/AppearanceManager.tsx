import { useEffect, useState } from 'react'
import { AlertTriangle, Palette, RotateCcw } from 'lucide-react'
import { resetDashboardToDefaults } from '../../lib/dashboardApi'
import { ACCENT_PRESETS, THEMES } from '../../lib/themes'
import type { DashboardState, ThemeId } from '../../types/dashboard'

interface AppearanceManagerProps {
  state: DashboardState
  onUpdateState: (patch: Partial<Omit<DashboardState, 'id'>>) => Promise<void>
  onNotify: (msg: string, tone?: 'success' | 'error') => void
}

export function AppearanceManager({
  state,
  onUpdateState,
  onNotify,
}: AppearanceManagerProps) {
  const [title, setTitle] = useState(state.event_title)
  const [subtitle, setSubtitle] = useState(state.event_subtitle)
  const [confirmReset, setConfirmReset] = useState(false)
  const [resetting, setResetting] = useState(false)

  useEffect(() => {
    setTitle(state.event_title)
    setSubtitle(state.event_subtitle)
  }, [state.event_title, state.event_subtitle])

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

      {/* Visual Theme Selector */}
      <div className="rounded-2xl bg-[#161922] border border-white/10 p-5 space-y-4">
        <div className="flex items-center gap-2">
          <Palette className="w-4 h-4 text-blue-400" />
          <h2 className="text-base font-semibold text-white">Visual Theme</h2>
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
                className={`text-left rounded-2xl p-3.5 border transition cursor-pointer ${
                  active
                    ? 'border-blue-500 bg-blue-500/10'
                    : 'border-white/10 bg-[#0D0F15] hover:border-white/25'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-white">{t.name}</span>
                  <div className="flex items-center gap-1">
                    <span
                      className="w-4 h-4 rounded-full border border-white/20"
                      style={{ backgroundColor: t.shellBg }}
                    />
                    <span
                      className="w-4 h-4 rounded-full border border-white/20"
                      style={{ backgroundColor: t.defaultAccent }}
                    />
                  </div>
                </div>
                <p className="text-[11px] text-zinc-400 mt-1">{t.description}</p>
              </button>
            )
          })}
        </div>

        {/* Accent Color */}
        <div className="pt-2 border-t border-white/10">
          <label className="block text-xs font-medium text-zinc-400 mb-2">Accent Color</label>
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
