import { useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { AlertTriangle } from 'lucide-react'
import { formatISTDate, formatScheduleTime, resolveItineraryStatuses } from '../../lib/time'
import {
  DAY2_PLACEHOLDER_ITEMS,
  DAY2_PLACEHOLDER_NOTE,
} from '../../lib/eventDisplay'
import type { ThemeTokens } from '../../lib/themes'
import type { DashboardState, ItineraryItem } from '../../types/dashboard'
import {
  VoxelCube,
  PixelCalendar,
  PixelPin,
  PixelChest,
  PixelCraftingTable,
  PixelBook,
  PixelFlag,
  type CubeTone,
} from '../voxel/PixelIcons'

interface ItineraryPanelProps {
  state: DashboardState
  items: ItineraryItem[]
  theme: ThemeTokens
  nowMs: number
  loading?: boolean
  isPreview?: boolean
}

const TONE_CYCLE: CubeTone[] = ['grass', 'sky', 'gold', 'berry', 'stone', 'wood']

function toneForItem(item: ItineraryItem, index: number): CubeTone {
  const title = item.title.toLowerCase()
  if (title.includes('regist') || title.includes('check')) return 'sky'
  if (title.includes('inaug') || title.includes('opening')) return 'gold'
  if (title.includes('brief') || title.includes('rule')) return 'stone'
  if (title.includes('problem')) return 'berry'
  if (title.includes('award') || title.includes('closing')) return 'gold'
  if (
    title.includes('lunch') ||
    title.includes('dinner') ||
    title.includes('breakfast') ||
    title.includes('food')
  ) {
    return 'wood'
  }
  return TONE_CYCLE[index % TONE_CYCLE.length]
}

/** Render the right pixel icon for each activity type. */
function ItemIcon({
  item,
  tone,
  className,
}: {
  item: ItineraryItem
  tone: CubeTone
  className?: string
}) {
  const title = item.title.toLowerCase()
  if (title.includes('regist') || title.includes('check'))
    return <PixelCalendar className={className} />
  if (title.includes('inaug') || title.includes('opening'))
    return <PixelCraftingTable className={className} />
  if (title.includes('brief') || title.includes('rule')) return <PixelBook className={className} />
  if (title.includes('award') || title.includes('closing')) return <PixelFlag className={className} />
  if (
    title.includes('problem') ||
    title.includes('submission') ||
    title.includes('demo')
  )
    return <PixelChest className={className} />
  if (
    title.includes('lunch') ||
    title.includes('dinner') ||
    title.includes('breakfast') ||
    title.includes('food')
  )
    return <VoxelCube tone="wood" className={className} />
  return <VoxelCube tone={tone} className={className} />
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

  const [activeDay, setActiveDay] = useState<0 | 1>(0)

  const statuses = useMemo(() => resolveItineraryStatuses(items, nowMs), [items, nowMs])

  const dayItems = useMemo(
    () => items.filter((item) => item.day_offset === activeDay),
    [items, activeDay],
  )

  const usingPlaceholder = activeDay === 1 && dayItems.length === 0 && !loading && items.length > 0
  const visibleItems = usingPlaceholder ? DAY2_PLACEHOLDER_ITEMS : dayItems

  const resolvedVisible = useMemo(
    () =>
      visibleItems.map((item) => ({
        item,
        status: usingPlaceholder
          ? ('upcoming' as const)
          : statuses.get(item.id) ?? ('upcoming' as const),
      })),
    [visibleItems, statuses, usingPlaceholder],
  )

  const activeItemId = resolvedVisible.find((entry) => entry.status === 'active')?.item.id ?? null
  const completedCount = resolvedVisible.filter((entry) => entry.status === 'completed').length

  // Auto-scroll to the active (“NOW”) activity on the selected day.
  useEffect(() => {
    if (!state.schedule_autoscroll || !activeItemId || !activeItemRef.current) return
    activeItemRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }, [activeDay, activeItemId, state.schedule_autoscroll])

  return (
    <aside
      id="itinerary"
      aria-label="Event itinerary"
      className="vx-wood relative flex h-full min-h-0 w-full scroll-mt-4 flex-col overflow-hidden"
    >
      <div className="vx-grass-strip -mx-[5px] -mt-[5px] shrink-0" />

      <div className={`shrink-0 ${isPreview ? 'px-2 pb-1.5 pt-1.5' : 'px-3.5 pb-2.5 pt-3'}`}>
        <div className="flex items-start justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <VoxelCube tone="grass" className="h-6 w-6 shrink-0" />
            <div className="min-w-0">
              <h2
                className={`truncate font-pixel text-[#2b2118] ${
                  isPreview ? 'text-[0.36rem]' : 'text-[0.52rem] sm:text-[0.62rem]'
                }`}
              >
                Event Itinerary
              </h2>
              <p
                className={`truncate font-bold text-[#7a5230] ${
                  isPreview ? 'text-[7px]' : 'text-[10px]'
                }`}
              >
                {formatISTDate(nowMs)} • IST
              </p>
            </div>
          </div>

          <span
            className={`shrink-0 rounded-full border-2 border-[#5c3a1e]/25 bg-[#f3e0b6] px-2 py-0.5 font-bold text-[#5c3a1e] ${
              isPreview ? 'text-[7px]' : 'text-[9px]'
            }`}
          >
            {completedCount}/{visibleItems.length} DONE
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Itinerary day"
          className={`relative grid grid-cols-2 ${isPreview ? 'mt-1.5 gap-1' : 'mt-2.5 gap-1.5'}`}
        >
          {([0, 1] as const).map((day) => (
            <button
              key={day}
              type="button"
              role="tab"
              aria-selected={activeDay === day}
              onClick={() => setActiveDay(day)}
              className={`vx-tab relative z-10 ${activeDay === day ? 'vx-tab--active' : 'vx-tab--idle'}`}
            >
              Day {day + 1}
              {/* Sliding active indicator lives inside the active tab (layout-animated). */}
              {activeDay === day && (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                  className="vx-tab-indicator"
                  aria-hidden="true"
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {usingPlaceholder && (
        <div
          className={`mx-2.5 mb-1.5 flex items-start gap-1.5 rounded-lg border-2 border-dashed border-[#8b5a2b]/50 bg-[#f3e0b6]/70 px-2 py-1 font-bold text-[#7a5230] ${
            isPreview ? 'text-[6px]' : 'text-[9px]'
          }`}
        >
          <AlertTriangle className="mt-0.5 h-3 w-3 shrink-0" />
          <span>{DAY2_PLACEHOLDER_NOTE}</span>
        </div>
      )}

      <div
        ref={scrollContainerRef}
        className={`vx-scroll min-h-0 flex-1 overflow-y-auto ${
          isPreview ? 'space-y-1 px-1.5 pb-2' : 'space-y-1.5 px-2.5 pb-2.5'
        }`}
      >
        {loading && items.length === 0 ? (
          <div className="space-y-2">
            {[0, 1, 2, 3].map((idx) => (
              <div
                key={idx}
                className={`animate-pulse rounded-lg border-2 border-[#8b5a2b]/20 bg-[#f3e0b6] ${
                  isPreview ? 'h-8' : 'h-14'
                }`}
              />
            ))}
          </div>
        ) : visibleItems.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center px-4 py-10 text-center">
            <VoxelCube tone="stone" className="mb-2 h-8 w-8" />
            <p className="text-sm font-extrabold text-[#2b2118]">No activities yet</p>
            <p className="mt-1 text-xs font-semibold text-[#7a5230]">
              Add activities in the Admin console to populate this timeline.
            </p>
          </div>
        ) : (
          resolvedVisible.map(({ item, status }, idx) => {
            const isActive = status === 'active'
            const isCompleted = status === 'completed'
            const isFeatured = /problem statement/i.test(item.title)
            const tone = toneForItem(item, idx)

            return (
              <motion.div
                key={item.id}
                ref={isActive ? activeItemRef : undefined}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.26, delay: Math.min(idx * 0.03, 0.2) }}
                className={`vx-row ${isActive ? 'vx-row--active' : ''} ${
                  isCompleted ? 'vx-row--completed' : ''
                } ${isFeatured && !isActive ? 'vx-row--featured' : ''}`}
              >
                <ItemIcon item={item} tone={tone} className={`shrink-0 ${isPreview ? 'mt-0.5 h-4 w-4' : 'mt-0.5 h-6 w-6'}`} />

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1.5">
                    <span
                      className={`vx-row-time ${
                        isActive ? 'text-[#2f7a3c]!' : ''
                      } ${isPreview ? 'text-[6px]!' : ''}`}
                    >
                      {formatScheduleTime(item.start_time)} – {formatScheduleTime(item.end_time)}
                    </span>
                    {isActive ? (
                      <span className="vx-now shrink-0">NOW</span>
                    ) : isCompleted ? (
                      <span className="shrink-0 text-[8px] font-black uppercase tracking-wider text-[#2f7a3c]">
                        Done
                      </span>
                    ) : isFeatured ? (
                      <span className="shrink-0 rounded border-2 border-[#5dbb3f] bg-[#d6f5a8] px-1 py-0.5 font-pixel text-[0.24rem] uppercase text-[#2f7a3c]">
                        PICK PS
                      </span>
                    ) : null}
                  </div>

                  <h3
                    className={`vx-row-title mt-0.5 ${
                      isCompleted ? 'line-through decoration-1' : ''
                    } ${isPreview ? 'text-[7px]!' : ''}`}
                  >
                    {item.title}
                  </h3>

                  {item.description && !isPreview && (
                    <p className="mt-0.5 line-clamp-2 text-[10px] font-semibold leading-snug text-[#7a5230]">
                      {item.description}
                    </p>
                  )}

                  {item.location && (
                    <div className="mt-0.5 inline-flex items-center gap-1 text-[9px] font-bold text-[#8a6a48]">
                      <PixelPin className="h-2.5 w-2.5 shrink-0" />
                      <span className="truncate">{item.location}</span>
                    </div>
                  )}
                </div>
              </motion.div>
            )
          })
        )}
      </div>

      <div className="h-1 shrink-0" style={{ backgroundColor: accent }} aria-hidden="true" />
    </aside>
  )
}
