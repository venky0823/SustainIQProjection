import type {
  ComputedItineraryStatus,
  DashboardState,
  ItineraryItem,
} from '../types/dashboard'

export const EVENT_TIMEZONE = 'Asia/Kolkata'

/**
 * Formats a timestamp in Asia/Kolkata (IST).
 */
export function formatISTClock(nowMs: number, includeSeconds = true): string {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: EVENT_TIMEZONE,
    hour: '2-digit',
    minute: '2-digit',
    second: includeSeconds ? '2-digit' : undefined,
    hour12: false,
  }).format(new Date(nowMs))
}

export function formatISTDate(nowMs: number): string {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: EVENT_TIMEZONE,
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(nowMs))
}

/**
 * Returns minutes since midnight in Asia/Kolkata (0..1439).
 */
export function getISTMinutesOfDay(nowMs: number): number {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: EVENT_TIMEZONE,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(new Date(nowMs))

  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '0')
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0')
  return (hour % 24) * 60 + minute
}

export function parseHHMMToMinutes(hhmm: string): number {
  const [hStr, mStr] = hhmm.split(':')
  const h = Number.parseInt(hStr || '0', 10)
  const m = Number.parseInt(mStr || '0', 10)
  if (Number.isNaN(h) || Number.isNaN(m)) return 0
  return Math.max(0, Math.min(23, h)) * 60 + Math.max(0, Math.min(59, m))
}

/**
 * Formats 24h HH:MM into crisp 12h or 24h display string.
 */
export function formatScheduleTime(hhmm: string): string {
  const [hStr, mStr] = hhmm.split(':')
  const h = Number.parseInt(hStr || '0', 10)
  const m = Number.parseInt(mStr || '0', 10)
  if (Number.isNaN(h) || Number.isNaN(m)) return hhmm
  const period = h >= 12 ? 'PM' : 'AM'
  const h12 = h % 12 === 0 ? 12 : h % 12
  return `${String(h12).padStart(2, '0')}:${String(m).padStart(2, '0')} ${period}`
}

/**
 * Determines whether an itinerary activity is completed, active, or upcoming
 * based on admin override first, then Asia/Kolkata live clock + day_offset.
 */
export function resolveItineraryStatuses(
  items: ItineraryItem[],
  nowMs: number,
  eventStartDayOffset = 0,
): Map<string, ComputedItineraryStatus> {
  const result = new Map<string, ComputedItineraryStatus>()
  const nowMinutes = getISTMinutesOfDay(nowMs)

  // Determine the earliest item start on Day 0 so we know if we're in Day 0 or Day 1
  // when an event spans overnight (e.g., 08:30 Day 0 -> 13:00 Day 1).
  const day0Items = items.filter((i) => i.day_offset === 0)
  const hasDay1Items = items.some((i) => i.day_offset > 0)
  const earliestDay0Min =
    day0Items.length > 0
      ? Math.min(...day0Items.map((i) => parseHHMMToMinutes(i.start_time)))
      : 0

  // If it's early morning before the earliest Day 0 item and there are Day 1 items,
  // treat the live clock as Day 1 (+1440m) so overnight schedules highlight seamlessly.
  const effectiveNowMin =
    eventStartDayOffset > 0
      ? nowMinutes + 1440
      : hasDay1Items && nowMinutes < earliestDay0Min - 60
        ? nowMinutes + 1440
        : nowMinutes

  for (const item of items) {
    if (item.status_override && item.status_override !== 'auto') {
      result.set(item.id, item.status_override)
      continue
    }

    const startMin = parseHHMMToMinutes(item.start_time) + item.day_offset * 1440
    let endMin = parseHHMMToMinutes(item.end_time) + item.day_offset * 1440
    if (endMin <= startMin) {
      endMin += 1440
    }

    if (effectiveNowMin >= endMin) {
      result.set(item.id, 'completed')
    } else if (effectiveNowMin >= startMin && effectiveNowMin < endMin) {
      result.set(item.id, 'active')
    } else {
      result.set(item.id, 'upcoming')
    }
  }

  return result
}

export interface ComputedTimerValues {
  displayMs: number
  hours: string
  minutes: string
  seconds: string
  progressRatio: number // 0..1
  effectiveStatus: DashboardState['timer_status']
}

/**
 * Calculates exact timer readout from server-synchronized state & server-adjusted nowMs.
 */
export function computeTimerValues(state: DashboardState, serverNowMs: number): ComputedTimerValues {
  const durationMs = Math.max(1000, Number(state.timer_duration_ms) || 86_400_000)
  const baseElapsed = Math.max(0, Number(state.timer_elapsed_ms) || 0)

  // Target-timestamp countdown mode (when target_at is explicitly set)
  if (state.timer_mode === 'countdown' && state.timer_target_at && state.timer_status === 'running') {
    const targetMs = new Date(state.timer_target_at).getTime()
    const remaining = Math.max(0, targetMs - serverNowMs)
    const effectiveStatus = remaining <= 0 ? 'completed' : 'running'
    const progressRatio = Math.max(0, Math.min(1, 1 - remaining / durationMs))
    return formatTimerBreakdown(remaining, progressRatio, effectiveStatus)
  }

  let totalElapsed = baseElapsed
  if (state.timer_status === 'running' && state.timer_started_at) {
    const startedMs = new Date(state.timer_started_at).getTime()
    totalElapsed += Math.max(0, serverNowMs - startedMs)
  }

  if (state.timer_mode === 'countdown') {
    const remaining = Math.max(0, durationMs - totalElapsed)
    const effectiveStatus =
      state.timer_status === 'running' && remaining <= 0 ? 'completed' : state.timer_status
    const progressRatio = Math.max(0, Math.min(1, totalElapsed / durationMs))
    return formatTimerBreakdown(remaining, progressRatio, effectiveStatus)
  }

  // Count-up / elapsed mode
  const cappedElapsed = Math.max(0, totalElapsed)
  const progressRatio = Math.max(0, Math.min(1, (cappedElapsed % 86_400_000) / 86_400_000))
  return formatTimerBreakdown(cappedElapsed, progressRatio, state.timer_status)
}

function formatTimerBreakdown(
  ms: number,
  progressRatio: number,
  effectiveStatus: DashboardState['timer_status'],
): ComputedTimerValues {
  const totalSeconds = Math.floor(Math.max(0, ms) / 1000)
  const hrs = Math.floor(totalSeconds / 3600)
  const mins = Math.floor((totalSeconds % 3600) / 60)
  const secs = totalSeconds % 60

  return {
    displayMs: ms,
    hours: String(hrs).padStart(2, '0'),
    minutes: String(mins).padStart(2, '0'),
    seconds: String(secs).padStart(2, '0'),
    progressRatio,
    effectiveStatus,
  }
}

export function msToHMS(ms: number): { hours: number; minutes: number; seconds: number } {
  const totalSec = Math.max(0, Math.floor(ms / 1000))
  return {
    hours: Math.floor(totalSec / 3600),
    minutes: Math.floor((totalSec % 3600) / 60),
    seconds: totalSec % 60,
  }
}

export function hmsToMs(hours: number, minutes: number, seconds: number): number {
  return Math.max(0, hours * 3600 + minutes * 60 + seconds) * 1000
}
