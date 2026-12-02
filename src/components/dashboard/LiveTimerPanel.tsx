import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { PixelPickaxe, PickaxesCross } from '../voxel/PixelIcons'
import { computeTimerValues, formatISTClock } from '../../lib/time'
import { EVENT_START_MS } from '../../lib/eventDisplay'
import type { ThemeTokens } from '../../lib/themes'
import type { DashboardState } from '../../types/dashboard'

interface LiveTimerPanelProps {
  state: DashboardState
  theme: ThemeTokens
  nowMs: number
  isPreview?: boolean
}

function toParts(ms: number) {
  const totalSeconds = Math.floor(Math.max(0, ms) / 1000)
  return {
    hours: String(Math.floor(totalSeconds / 3600)).padStart(2, '0'),
    minutes: String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0'),
    seconds: String(totalSeconds % 60).padStart(2, '0'),
  }
}

/** Single digit cell that rolls vertically when its value changes. */
function CountBox({
  value,
  label,
  isPreview,
  isCompleted,
}: {
  value: string
  label: string
  isPreview?: boolean
  isCompleted?: boolean
}) {
  // Track the previous value in a ref (no setState, so no cascading renders).
  const [prevValue, setPrevValue] = useState(value)

  useEffect(() => {
    setPrevValue(value)
  }, [value])

  const digitHeight = isPreview ? 'h-[20px]' : 'h-[34px] sm:h-[44px]'

  return (
    <div className="flex flex-col items-center">
      <div
        className={`vx-count-box relative flex items-center justify-center overflow-hidden min-w-[52px] sm:min-w-[72px] min-h-[40px] sm:min-h-[52px] px-2 py-1.5 sm:px-3.5 sm:py-2 ${
          isPreview ? 'min-w-[34px] px-1.5 py-1 min-h-[24px] sm:min-h-[32px]' : ''
        }`}
      >
        <div className={`relative overflow-hidden ${digitHeight} w-full flex items-center justify-center`}>
          <AnimatePresence mode="sync">
            {prevValue !== value && (
              <motion.div
                key="out"
                exit={{ y: '-100%', opacity: 0 }}
                transition={{ duration: 0.14, ease: 'easeIn' }}
                className="absolute inset-0 flex items-center justify-center w-full"
              >
                <span className={`vx-count-num select-none text-center w-full ${isCompleted ? 'vx-count-num--done' : ''}`}>
                  {prevValue}
                </span>
              </motion.div>
            )}
            <motion.div
              key={value}
              initial={{ y: '100%', opacity: 1 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="absolute inset-0 flex items-center justify-center w-full"
            >
              <span className={`vx-count-num select-none text-center w-full ${isCompleted ? 'vx-count-num--done' : ''}`}>
                {value}
              </span>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <span
        className={`vx-count-label mt-1 uppercase text-center ${
          isPreview ? 'text-[0.28rem]' : 'text-[0.36rem] sm:text-[0.44rem]'
        }`}
      >
        {label}
      </span>
    </div>
  )
}

export function LiveTimerPanel({ state, theme, nowMs, isPreview = false }: LiveTimerPanelProps) {
  const timer = computeTimerValues(state, nowMs)
  const accent = state.accent_color || theme.defaultAccent

  const usesEventTarget =
    state.timer_status === 'idle' &&
    !state.timer_target_at &&
    !state.timer_started_at &&
    (Number(state.timer_elapsed_ms) || 0) === 0

  const eventRemainingMs = Math.max(0, EVENT_START_MS - nowMs)
  const display = usesEventTarget ? toParts(eventRemainingMs) : timer
  const isCompleted = usesEventTarget ? eventRemainingMs <= 0 : timer.effectiveStatus === 'completed'
  const eventLive = usesEventTarget && eventRemainingMs <= 0

  const label = usesEventTarget
    ? eventLive
      ? 'HACKATHON IS LIVE'
      : 'HACKATHON BEGINS IN'
    : state.timer_label || (state.timer_mode === 'countdown' ? '24-HOUR COUNTDOWN' : 'ELAPSED TIME')

  const statusMeta = usesEventTarget
    ? eventLive
      ? { label: 'Live', dot: '#5dbb3f', pulse: true }
      : { label: 'Countdown', dot: '#f5c518', pulse: true }
    : {
        running: { label: 'Live', dot: '#10B981', pulse: true },
        paused: { label: 'Paused', dot: '#F59E0B', pulse: false },
        idle: { label: 'Standby', dot: '#8a6a48', pulse: false },
        completed: { label: 'Time Elapsed', dot: '#F43F5E', pulse: true },
      }[timer.effectiveStatus]

  return (
    <section
      aria-label="Hackathon countdown"
      className={`vx-wood vx-plank-frame relative flex h-full flex-col justify-between gap-2 ${
        isPreview ? 'p-2' : 'p-3 sm:p-4'
      }`}
    >
      <div className="flex items-center justify-between gap-2 px-1">
        <div className="flex min-w-0 items-center gap-2">
          {!isPreview && (
            <div className="shrink-0">
              <PickaxesCross className="h-8 w-8 shrink-0 sm:h-9 sm:w-9" />
            </div>
          )}
          <div className="min-w-0">
            <p
              className={`vx-count-label truncate font-pixel leading-relaxed text-[#5c3a1e] ${
                isPreview ? 'text-[0.3rem]' : 'text-[0.46rem] sm:text-[0.56rem]'
              }`}
            >
              {label}
            </p>
            {state.show_ist_clock && !isPreview && (
              <p className="mt-0.5 flex items-center gap-1 text-[10px] font-bold text-[#7a5230]">
                <PixelPickaxe className="h-2.5 w-2.5 shrink-0" />
                {formatISTClock(nowMs)} IST
              </p>
            )}
          </div>
        </div>

        <span
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border-2 border-[#5c3a1e]/25 bg-[#f3e0b6] px-2 py-0.5 font-bold uppercase tracking-wide text-[#5c3a1e] ${
            isPreview ? 'text-[0.28rem]' : 'text-[0.5rem]'
          }`}
        >
          <span className="relative flex h-1.5 w-1.5">
            {statusMeta.pulse && (
              <span
                className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-70"
                style={{ backgroundColor: statusMeta.dot }}
              />
            )}
            <span
              className="relative inline-flex h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: statusMeta.dot }}
            />
          </span>
          {statusMeta.label}
        </span>
      </div>

      <div
        className={`flex items-center justify-center ${
          isPreview ? 'gap-1' : 'gap-1.5 sm:gap-2.5'
        }`}
      >
        <CountBox
          value={display.hours}
          label="Hours"
          isPreview={isPreview}
          isCompleted={isCompleted}
        />
        <span
          className={`vx-count-num select-none text-center ${
            isPreview ? 'text-xs' : 'text-base sm:text-2xl'
          }`}
        >
          :
        </span>
        <CountBox
          value={display.minutes}
          label="Minutes"
          isPreview={isPreview}
          isCompleted={isCompleted}
        />
        <span
          className={`vx-count-num select-none text-center ${
            isPreview ? 'text-xs' : 'text-base sm:text-2xl'
          }`}
        >
          :
        </span>
        <CountBox
          value={display.seconds}
          label="Seconds"
          isPreview={isPreview}
          isCompleted={isCompleted}
        />
      </div>

      {!isPreview && (
        <div className="flex items-center gap-2 px-1">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full border border-[#5c3a1e]/25 bg-[#e8d09a]">
            <motion.div
              className="h-full rounded-full"
              initial={false}
              animate={{
                width: usesEventTarget
                  ? eventLive
                    ? '100%'
                    : '8%'
                  : `${Math.round(timer.progressRatio * 1000) / 10}%`,
              }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              style={{
                backgroundColor: isCompleted ? '#a82f4d' : accent,
              }}
            />
          </div>
          <span className="shrink-0 font-pixel text-[0.3rem] tracking-wider text-[#7a5230]">
            {usesEventTarget ? 'SYNCED • IST' : `${state.timer_mode === 'countdown' ? 'COUNTDOWN' : 'ELAPSED'} • ${Math.round(timer.progressRatio * 100)}%`}
          </span>
        </div>
      )}
    </section>
  )
}
