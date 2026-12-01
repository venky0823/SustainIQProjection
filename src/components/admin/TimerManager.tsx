import { useEffect, useState } from 'react'
import { Pause, Play, RotateCcw, Timer } from 'lucide-react'
import { computeTimerValues, hmsToMs, msToHMS } from '../../lib/time'
import type { DashboardState, TimerMode } from '../../types/dashboard'

interface TimerManagerProps {
  state: DashboardState
  nowMs: number
  onUpdateState: (patch: Partial<Omit<DashboardState, 'id'>>) => Promise<void>
  onNotify: (msg: string, tone?: 'success' | 'error') => void
}

const PRESETS = [
  { label: '24 Hours', ms: 24 * 3600 * 1000 },
  { label: '12 Hours', ms: 12 * 3600 * 1000 },
  { label: '6 Hours', ms: 6 * 3600 * 1000 },
  { label: '1 Hour', ms: 3600 * 1000 },
  { label: '30 Min', ms: 30 * 60 * 1000 },
]

export function TimerManager({ state, nowMs, onUpdateState, onNotify }: TimerManagerProps) {
  const timer = computeTimerValues(state, nowMs)
  const initialHMS = msToHMS(state.timer_duration_ms)
  const [hours, setHours] = useState(initialHMS.hours)
  const [minutes, setMinutes] = useState(initialHMS.minutes)
  const [seconds, setSeconds] = useState(initialHMS.seconds)
  const [label, setLabel] = useState(state.timer_label)
  const [targetLocal, setTargetLocal] = useState('')

  useEffect(() => {
    const hms = msToHMS(state.timer_duration_ms)
    setHours(hms.hours)
    setMinutes(hms.minutes)
    setSeconds(hms.seconds)
  }, [state.timer_duration_ms])

  useEffect(() => {
    setLabel(state.timer_label)
  }, [state.timer_label])

  const getCurrentElapsedMs = () => {
    let elapsed = Number(state.timer_elapsed_ms) || 0
    if (state.timer_status === 'running' && state.timer_started_at) {
      elapsed += Math.max(0, nowMs - new Date(state.timer_started_at).getTime())
    }
    return elapsed
  }

  const handleStartOrResume = async () => {
    const serverIso = new Date(nowMs).toISOString()
    await onUpdateState({
      timer_status: 'running',
      timer_started_at: serverIso,
      timer_target_at: null,
    })
    onNotify('Timer started across all displays.')
  }

  const handlePause = async () => {
    const elapsed = getCurrentElapsedMs()
    await onUpdateState({
      timer_status: 'paused',
      timer_elapsed_ms: elapsed,
      timer_started_at: null,
      timer_target_at: null,
    })
    onNotify('Timer paused.')
  }

  const handleReset = async () => {
    await onUpdateState({
      timer_status: 'idle',
      timer_elapsed_ms: 0,
      timer_started_at: null,
      timer_target_at: null,
    })
    onNotify('Timer reset.')
  }

  const handleApplyDuration = async (ms: number) => {
    const clamped = Math.max(1000, ms)
    await onUpdateState({
      timer_duration_ms: clamped,
      timer_elapsed_ms: 0,
      timer_status: 'idle',
      timer_started_at: null,
      timer_target_at: null,
    })
    onNotify('Timer duration updated.')
  }

  const handleAdjustDelta = async (deltaMs: number) => {
    const nextDuration = Math.max(60_000, Number(state.timer_duration_ms) + deltaMs)
    await onUpdateState({
      timer_duration_ms: nextDuration,
      timer_target_at: null,
    })
    onNotify(`Adjusted timer by ${deltaMs > 0 ? '+' : ''}${Math.round(deltaMs / 60000)}m.`)
  }

  const handleApplyISTTarget = async () => {
    if (!targetLocal) return
    // Interpret datetime-local input explicitly in Asia/Kolkata (+05:30)
    const targetIso = `${targetLocal}:00+05:30`
    const targetMs = new Date(targetIso).getTime()
    if (Number.isNaN(targetMs)) {
      onNotify('Invalid target date/time.', 'error')
      return
    }
    const diff = Math.max(1000, targetMs - nowMs)
    await onUpdateState({
      timer_mode: 'countdown',
      timer_duration_ms: diff,
      timer_elapsed_ms: 0,
      timer_started_at: new Date(nowMs).toISOString(),
      timer_target_at: new Date(targetMs).toISOString(),
      timer_status: 'running',
    })
    onNotify('Live IST target deadline activated.')
  }

  return (
    <div className="space-y-6">
      {/* Live Status & Transport Controls */}
      <div className="rounded-2xl bg-[#161922] border border-white/10 p-5 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/15 text-blue-400 flex items-center justify-center">
              <Timer className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Synchronized Readout
              </p>
              <p className="font-tabular text-3xl font-bold text-white tracking-tight mt-0.5">
                {timer.hours}:{timer.minutes}:{timer.seconds}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {timer.effectiveStatus !== 'running' ? (
              <button
                type="button"
                onClick={() => void handleStartOrResume()}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white transition cursor-pointer"
              >
                <Play className="w-4 h-4" />
                <span>{state.timer_status === 'paused' ? 'Resume' : 'Start Timer'}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => void handlePause()}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/30 text-xs font-semibold text-amber-300 transition cursor-pointer"
              >
                <Pause className="w-4 h-4" />
                <span>Pause</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => void handleReset()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-zinc-200 transition cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Mode & Label */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-white/10">
          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1.5">Timer Mode</label>
            <div className="grid grid-cols-2 gap-2">
              {(['countdown', 'countup'] as TimerMode[]).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() =>
                    void onUpdateState({
                      timer_mode: mode,
                      timer_status: 'idle',
                      timer_elapsed_ms: 0,
                      timer_started_at: null,
                      timer_target_at: null,
                    }).then(() =>
                      onNotify(
                        mode === 'countdown'
                          ? 'Switched to 24-Hour Countdown mode.'
                          : 'Switched to Count-Up Elapsed mode.',
                      ),
                    )
                  }
                  className={`py-2 px-3 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                    state.timer_mode === mode
                      ? 'bg-blue-600/20 border-blue-500 text-blue-300'
                      : 'bg-[#0D0F15] border-white/10 text-zinc-400 hover:text-white'
                  }`}
                >
                  {mode === 'countdown' ? '24h Countdown' : 'Count-Up Elapsed'}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1.5">Timer Title</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                className="flex-1 rounded-xl bg-[#0D0F15] border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
              />
              <button
                type="button"
                onClick={() =>
                  void onUpdateState({ timer_label: label }).then(() =>
                    onNotify('Timer label saved.'),
                  )
                }
                className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold text-white cursor-pointer"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Duration Presets & Custom HH:MM:SS */}
      <div className="rounded-2xl bg-[#161922] border border-white/10 p-5 space-y-4">
        <h3 className="text-sm font-semibold text-white">Duration & Live Adjustments</h3>

        <div className="flex flex-wrap gap-2">
          {PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => void handleApplyDuration(preset.ms)}
              className="px-3 py-1.5 rounded-xl bg-[#0D0F15] hover:bg-white/10 border border-white/10 text-xs font-medium text-zinc-200 transition cursor-pointer"
            >
              {preset.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-end gap-3 pt-2">
          <div>
            <label className="block text-[11px] text-zinc-400 mb-1">Hours</label>
            <input
              type="number"
              min={0}
              max={99}
              value={hours}
              onChange={(e) => setHours(Math.max(0, Number(e.target.value)))}
              className="w-20 rounded-xl bg-[#0D0F15] border border-white/10 px-3 py-2 text-sm font-tabular text-white focus:outline-none focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-[11px] text-zinc-400 mb-1">Minutes</label>
            <input
              type="number"
              min={0}
              max={59}
              value={minutes}
              onChange={(e) => setMinutes(Math.max(0, Math.min(59, Number(e.target.value))))}
              className="w-20 rounded-xl bg-[#0D0F15] border border-white/10 px-3 py-2 text-sm font-tabular text-white focus:outline-none focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-[11px] text-zinc-400 mb-1">Seconds</label>
            <input
              type="number"
              min={0}
              max={59}
              value={seconds}
              onChange={(e) => setSeconds(Math.max(0, Math.min(59, Number(e.target.value))))}
              className="w-20 rounded-xl bg-[#0D0F15] border border-white/10 px-3 py-2 text-sm font-tabular text-white focus:outline-none focus:border-blue-500"
            />
          </div>
          <button
            type="button"
            onClick={() => void handleApplyDuration(hmsToMs(hours, minutes, seconds))}
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white transition cursor-pointer"
          >
            Set Duration
          </button>
        </div>

        {/* Quick nudge */}
        <div className="pt-2 border-t border-white/10">
          <p className="text-xs text-zinc-400 mb-2">Quick Time Adjustment</p>
          <div className="flex flex-wrap gap-1.5">
            {[-60, -15, -5, -1, 1, 5, 15, 60].map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => void handleAdjustDelta(m * 60_000)}
                className="px-2.5 py-1 rounded-lg bg-[#0D0F15] hover:bg-white/10 border border-white/10 text-xs font-tabular text-zinc-300 cursor-pointer"
              >
                {m > 0 ? `+${m}m` : `${m}m`}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Exact Target Date/Time (Asia/Kolkata) */}
      <div className="rounded-2xl bg-[#161922] border border-white/10 p-5 space-y-3">
        <div>
          <h3 className="text-sm font-semibold text-white">Target Deadline (Asia/Kolkata IST)</h3>
          <p className="text-xs text-zinc-400 mt-0.5">
            Alternatively set an exact IST finish timestamp and start counting down immediately.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2.5">
          <input
            type="datetime-local"
            value={targetLocal}
            onChange={(e) => setTargetLocal(e.target.value)}
            className="flex-1 rounded-xl bg-[#0D0F15] border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
          />
          <button
            type="button"
            onClick={() => void handleApplyISTTarget()}
            className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold text-white transition cursor-pointer"
          >
            Count Down to IST Target
          </button>
        </div>
      </div>
    </div>
  )
}
