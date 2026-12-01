import { AnimatePresence, motion } from 'framer-motion'
import { Clock3, Timer } from 'lucide-react'
import { computeTimerValues, formatISTClock } from '../../lib/time'
import type { ThemeTokens } from '../../lib/themes'
import type { DashboardState } from '../../types/dashboard'

interface LiveTimerPanelProps {
  state: DashboardState
  theme: ThemeTokens
  nowMs: number
  isPreview?: boolean
}

function DigitSegment({
  value,
  label,
  theme,
  accent,
  isCompleted,
  isPreview,
}: {
  value: string
  label: string
  theme: ThemeTokens
  accent: string
  isCompleted: boolean
  isPreview?: boolean
}) {
  return (
    <div className="flex flex-col items-center">
      <div
        className={`relative overflow-hidden flex items-center justify-center rounded-2xl ${
          isPreview
            ? 'px-2.5 py-1.5 min-w-[46px]'
            : 'px-3.5 py-2 sm:px-5 sm:py-2.5 min-w-[74px] sm:min-w-[110px] xl:min-w-[132px]'
        }`}
        style={{
          backgroundColor: theme.cardElevatedBg,
          border: `1px solid ${isCompleted ? 'rgba(225, 29, 72, 0.35)' : theme.cardBorder}`,
        }}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={value}
            initial={{ y: 8, opacity: 0.3 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -8, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className={`font-tabular font-bold tracking-tight leading-none select-none ${
              isPreview
                ? 'text-xl'
                : 'text-3xl sm:text-5xl lg:text-[3.4rem] xl:text-[4.15rem]'
            }`}
            style={{
              color: isCompleted ? '#F43F5E' : theme.textPrimary,
            }}
          >
            {value}
          </motion.span>
        </AnimatePresence>
        <span
          className="absolute bottom-0 inset-x-4 h-[2px] rounded-full opacity-55"
          style={{ backgroundColor: isCompleted ? '#F43F5E' : accent }}
        />
      </div>
      <span
        className={`mt-1.5 uppercase tracking-[0.18em] font-semibold ${
          isPreview ? 'text-[8px]' : 'text-[10px] sm:text-[11px]'
        }`}
        style={{ color: theme.textMuted }}
      >
        {label}
      </span>
    </div>
  )
}

export function LiveTimerPanel({ state, theme, nowMs, isPreview = false }: LiveTimerPanelProps) {
  const timer = computeTimerValues(state, nowMs)
  const accent = state.accent_color || theme.defaultAccent
  const isCompleted = timer.effectiveStatus === 'completed'

  const statusMeta = {
    running: { label: 'Live', dot: '#10B981', pulse: true },
    paused: { label: 'Paused', dot: '#F59E0B', pulse: false },
    idle: { label: 'Standby', dot: theme.textMuted, pulse: false },
    completed: { label: 'Time Elapsed', dot: '#F43F5E', pulse: true },
  }[timer.effectiveStatus]

  return (
    <section
      aria-label="Live 24-Hour Event Timer"
      className="relative w-full h-full overflow-hidden rounded-[22px] flex flex-col justify-between px-4 py-3.5 sm:px-6 sm:py-4"
      style={{
        backgroundColor: theme.cardBg,
        border: `1px solid ${theme.cardBorder}`,
        boxShadow: theme.cardShadow,
      }}
    >
      {/* Top metadata row */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className={`rounded-lg flex items-center justify-center shrink-0 ${
              isPreview ? 'w-5 h-5' : 'w-7 h-7'
            }`}
            style={{ backgroundColor: theme.pillBg, color: accent }}
          >
            <Timer className={isPreview ? 'w-3 h-3' : 'w-4 h-4'} />
          </div>
          <div className="min-w-0">
            <p
              className={`font-semibold uppercase tracking-[0.16em] truncate ${
                isPreview ? 'text-[9px]' : 'text-[11px] sm:text-xs'
              }`}
              style={{ color: theme.textSecondary }}
            >
              {state.timer_label || (state.timer_mode === 'countdown' ? '24-Hour Countdown' : 'Elapsed Time')}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {state.show_ist_clock && (
            <div
              className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full font-tabular font-medium ${
                isPreview ? 'text-[9px]' : 'text-xs'
              }`}
              style={{ backgroundColor: theme.pillBg, color: theme.pillText }}
            >
              <Clock3 className="w-3 h-3 opacity-70" />
              <span>{formatISTClock(nowMs)} IST</span>
            </div>
          )}

          <div
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full font-semibold uppercase tracking-wider ${
              isPreview ? 'text-[9px]' : 'text-[11px]'
            }`}
            style={{ backgroundColor: theme.pillBg, color: theme.textPrimary }}
          >
            <span className="relative flex h-2 w-2">
              {statusMeta.pulse && (
                <span
                  className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                  style={{ backgroundColor: statusMeta.dot }}
                />
              )}
              <span
                className="relative inline-flex rounded-full h-2 w-2"
                style={{ backgroundColor: statusMeta.dot }}
              />
            </span>
            <span>{statusMeta.label}</span>
          </div>
        </div>
      </div>

      {/* Central large HH : MM : SS readout */}
      <div className="flex items-center justify-center gap-2 sm:gap-3.5 my-auto py-1">
        <DigitSegment
          value={timer.hours}
          label="Hours"
          theme={theme}
          accent={accent}
          isCompleted={isCompleted}
          isPreview={isPreview}
        />
        <span
          className={`font-tabular font-bold pb-5 select-none ${
            isPreview ? 'text-lg' : 'text-2xl sm:text-4xl'
          }`}
          style={{ color: theme.textMuted }}
        >
          :
        </span>
        <DigitSegment
          value={timer.minutes}
          label="Minutes"
          theme={theme}
          accent={accent}
          isCompleted={isCompleted}
          isPreview={isPreview}
        />
        <span
          className={`font-tabular font-bold pb-5 select-none ${
            isPreview ? 'text-lg' : 'text-2xl sm:text-4xl'
          }`}
          style={{ color: theme.textMuted }}
        >
          :
        </span>
        <DigitSegment
          value={timer.seconds}
          label="Seconds"
          theme={theme}
          accent={accent}
          isCompleted={isCompleted}
          isPreview={isPreview}
        />
      </div>

      {/* Subtle sprint progress bar */}
      <div className="flex items-center gap-3">
        <div
          className="flex-1 h-1.5 rounded-full overflow-hidden"
          style={{ backgroundColor: theme.pillBg }}
        >
          <motion.div
            className="h-full rounded-full"
            initial={false}
            animate={{ width: `${Math.round(timer.progressRatio * 1000) / 10}%` }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            style={{ backgroundColor: isCompleted ? '#F43F5E' : accent }}
          />
        </div>
        <span
          className={`font-tabular font-semibold shrink-0 ${
            isPreview ? 'text-[9px]' : 'text-[11px]'
          }`}
          style={{ color: theme.textMuted }}
        >
          {state.timer_mode === 'countdown' ? 'COUNTDOWN' : 'ELAPSED'} •{' '}
          {Math.round(timer.progressRatio * 100)}%
        </span>
      </div>
    </section>
  )
}
