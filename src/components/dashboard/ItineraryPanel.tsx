import { useEffect, useMemo, useRef } from 'react'
import { motion } from 'framer-motion'
import { CalendarClock, CheckCircle2, MapPin, Radio } from 'lucide-react'
import { formatISTDate, formatScheduleTime, resolveItineraryStatuses } from '../../lib/time'
import type { ThemeTokens } from '../../lib/themes'
import type { DashboardState, ItineraryItem } from '../../types/dashboard'

interface ItineraryPanelProps {
  state: DashboardState
  items: ItineraryItem[]
  theme: ThemeTokens
  nowMs: number
  loading?: boolean
  isPreview?: boolean
}

export function ItineraryPanel({
  state,
  items,
  theme,
  nowMs,
  loading = false,
  isPreview = false,
}: ItineraryPanelProps) {
  const accent = state.accent_color || theme.defaultAccent
  const scrollContainerRef = useRef<HTMLDivElement | null>(null)
  const activeItemRef = useRef<HTMLDivElement | null>(null)

  const statuses = useMemo(() => resolveItineraryStatuses(items, nowMs), [items, nowMs])

  const activeItemId = useMemo(() => {
    for (const item of items) {
      if (statuses.get(item.id) === 'active') return item.id
    }
    return null
  }, [items, statuses])

  const completedCount = useMemo(() => {
    let count = 0
    for (const item of items) {
      if (statuses.get(item.id) === 'completed') count += 1
    }
    return count
  }, [items, statuses])

  // Auto-scroll to the active ("NOW") activity when enabled
  useEffect(() => {
    if (!state.schedule_autoscroll || !activeItemId || !activeItemRef.current) return
    activeItemRef.current.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    })
  }, [activeItemId, state.schedule_autoscroll])

  return (
    <aside
      aria-label="Daily Event Itinerary"
      className="w-full h-full overflow-hidden rounded-[22px] flex flex-col"
      style={{
        backgroundColor: theme.cardBg,
        border: `1px solid ${theme.cardBorder}`,
        boxShadow: theme.cardShadow,
      }}
    >
      {/* Header */}
      <div
        className="px-5 py-4 flex items-center justify-between gap-3 shrink-0"
        style={{ borderBottom: `1px solid ${theme.cardBorder}` }}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
            style={{ backgroundColor: theme.pillBg, color: accent }}
          >
            <CalendarClock className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h2
              className={`font-bold tracking-tight truncate ${
                isPreview ? 'text-xs' : 'text-base sm:text-lg'
              }`}
              style={{ color: theme.textPrimary }}
            >
              Daily Itinerary
            </h2>
            <p
              className={`truncate ${isPreview ? 'text-[9px]' : 'text-xs'}`}
              style={{ color: theme.textMuted }}
            >
              {formatISTDate(nowMs)} • IST
            </p>
          </div>
        </div>

        <div
          className={`px-2.5 py-1 rounded-full font-tabular font-semibold shrink-0 ${
            isPreview ? 'text-[9px]' : 'text-xs'
          }`}
          style={{ backgroundColor: theme.pillBg, color: theme.pillText }}
        >
          {completedCount}/{items.length} Done
        </div>
      </div>

      {/* Vertical Timeline List */}
      <div
        ref={scrollContainerRef}
        className="flex-1 overflow-y-auto clean-scroll px-4 sm:px-5 py-4 space-y-2.5"
      >
        {loading && items.length === 0 ? (
          <div className="space-y-3 animate-pulse">
            {[0, 1, 2, 3, 4].map((idx) => (
              <div
                key={idx}
                className="h-20 rounded-2xl"
                style={{ backgroundColor: theme.pillBg }}
              />
            ))}
          </div>
        ) : items.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4">
            <p className="text-sm font-semibold" style={{ color: theme.textPrimary }}>
              Schedule is empty
            </p>
            <p className="text-xs mt-1" style={{ color: theme.textMuted }}>
              Add activities in the Admin Panel to populate the live timeline.
            </p>
          </div>
        ) : (
          <div className="relative pl-5 space-y-2.5">
            {/* Continuous vertical timeline rail */}
            <div
              aria-hidden="true"
              className="absolute left-[7px] top-3 bottom-3 w-[1.5px]"
              style={{ backgroundColor: theme.timelineTrack }}
            />

            {items.map((item, idx) => {
              const status = statuses.get(item.id) ?? 'upcoming'
              const isActive = status === 'active'
              const isCompleted = status === 'completed'

              return (
                <motion.div
                  key={item.id}
                  ref={isActive ? activeItemRef : undefined}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, delay: Math.min(idx * 0.03, 0.25) }}
                  className="relative"
                >
                  {/* Timeline Node */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[19px] top-4 flex items-center justify-center"
                  >
                    {isActive ? (
                      <span className="relative flex h-3.5 w-3.5 items-center justify-center">
                        <span
                          className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                          style={{ backgroundColor: accent }}
                        />
                        <span
                          className="relative inline-flex rounded-full h-2.5 w-2.5 ring-4"
                          style={{
                            backgroundColor: accent,
                            boxShadow: `0 0 0 3px ${accent}33`,
                          }}
                        />
                      </span>
                    ) : isCompleted ? (
                      <CheckCircle2
                        className="w-3.5 h-3.5"
                        style={{ color: '#10B981', backgroundColor: theme.cardBg }}
                      />
                    ) : (
                      <span
                        className="w-2.5 h-2.5 rounded-full border-2"
                        style={{
                          backgroundColor: theme.cardBg,
                          borderColor: theme.textMuted,
                        }}
                      />
                    )}
                  </span>

                  {/* Activity Card */}
                  <div
                    className={`rounded-2xl transition-all duration-300 ${
                      isPreview ? 'px-3 py-2' : 'px-3.5 py-3'
                    }`}
                    style={{
                      backgroundColor: isActive
                        ? theme.cardElevatedBg
                        : isCompleted
                          ? theme.completedBg
                          : 'transparent',
                      border: `1px solid ${
                        isActive ? `${accent}66` : theme.cardBorder
                      }`,
                      boxShadow: isActive ? `0 8px 24px -10px ${accent}40` : 'none',
                      opacity: isCompleted ? 0.62 : 1,
                    }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-tabular font-semibold tracking-tight ${
                          isPreview ? 'text-[9px]' : 'text-xs'
                        }`}
                        style={{ color: isActive ? accent : theme.textSecondary }}
                      >
                        {formatScheduleTime(item.start_time)} – {formatScheduleTime(item.end_time)}
                        {item.day_offset > 0 && (
                          <span className="ml-1.5 opacity-75">• Day {item.day_offset + 1}</span>
                        )}
                      </span>

                      {isActive && (
                        <span
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider text-white shrink-0"
                          style={{ backgroundColor: accent }}
                        >
                          <Radio className="w-2.5 h-2.5 animate-pulse" />
                          NOW
                        </span>
                      )}
                      {isCompleted && (
                        <span
                          className="text-[10px] font-semibold uppercase tracking-wider shrink-0"
                          style={{ color: '#10B981' }}
                        >
                          Done
                        </span>
                      )}
                    </div>

                    <h3
                      className={`font-semibold leading-snug mt-1 ${
                        isPreview ? 'text-xs' : 'text-sm sm:text-[15px]'
                      } ${isCompleted ? 'line-through decoration-1' : ''}`}
                      style={{ color: theme.textPrimary }}
                    >
                      {item.title}
                    </h3>

                    {item.description && (
                      <p
                        className={`leading-relaxed mt-0.5 line-clamp-2 ${
                          isPreview ? 'text-[10px]' : 'text-xs'
                        }`}
                        style={{ color: theme.textSecondary }}
                      >
                        {item.description}
                      </p>
                    )}

                    {item.location && (
                      <div
                        className={`inline-flex items-center gap-1 mt-1.5 ${
                          isPreview ? 'text-[9px]' : 'text-[11px]'
                        }`}
                        style={{ color: theme.textMuted }}
                      >
                        <MapPin className="w-3 h-3 shrink-0" />
                        <span>{item.location}</span>
                      </div>
                    )}
                  </div>
                </motion.div>
              )
            })}
          </div>
        )}
      </div>
    </aside>
  )
}
