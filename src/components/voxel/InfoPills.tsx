import { PixelCalendar, PixelPin, PixelHourglass } from './PixelIcons'
import { EVENT_INFO_PILLS } from '../../lib/eventDisplay'

const ICONS = {
  calendar: PixelCalendar,
  pin: PixelPin,
  clock: PixelHourglass,
} as const

export function InfoPills() {
  return (
    <div
      id="info"
      className="flex h-full scroll-mt-4 flex-col justify-center gap-1.5"
      aria-label="Event details"
    >
      {EVENT_INFO_PILLS.map((pill) => {
        const Icon = ICONS[pill.icon]
        return (
          <div key={pill.id} className="vx-info-pill">
            <span className="vx-info-icon">
              <Icon className="h-3.5 w-3.5 shrink-0" />
            </span>
            <span className="min-w-0 leading-tight">{pill.label}</span>
          </div>
        )
      })}
    </div>
  )
}
