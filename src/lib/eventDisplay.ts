import type { ItineraryItem } from '../types/dashboard'

/**
 * Display-only event metadata for the public page.
 * These values are presentation copy/navigation data only — they are never
 * sent to Supabase and never alter any API payload or database row.
 */

/** Live countdown target used when the synchronized timer is idle. */
export const EVENT_START_ISO = '2026-12-03T08:00:00+05:30'
export const EVENT_START_MS = new Date(EVENT_START_ISO).getTime()

export interface EventInfoPill {
  id: string
  label: string
  icon: 'calendar' | 'pin' | 'clock'
}

export const EVENT_INFO_PILLS: EventInfoPill[] = [
  { id: 'dates', label: '03 – 04 Dec 2026', icon: 'calendar' },
  { id: 'venue', label: 'Sports Complex, VVCE', icon: 'pin' },
  { id: 'duration', label: '24 Hours (Offline)', icon: 'clock' },
]

/**
 * Clearly marked fallback used ONLY when Day 2 has no rows in the live
 * itinerary. Real Supabase data always takes priority.
 */
export const DAY2_PLACEHOLDER_NOTE =
  'Placeholder schedule — add Day 2 activities in the Admin console.'

export const DAY2_PLACEHOLDER_ITEMS: ItineraryItem[] = [
  {
    id: 'placeholder-day2-1',
    title: 'Morning Stand-up & Mentor Rounds',
    description: 'Placeholder activity — replace with real Day 2 data.',
    location: 'Innovation Floor',
    start_time: '08:00',
    end_time: '09:00',
    day_offset: 1,
    status_override: 'upcoming',
    sort_order: 0,
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'placeholder-day2-2',
    title: 'Final Submissions Lock',
    description: 'Placeholder activity — replace with real Day 2 data.',
    location: 'Main Auditorium',
    start_time: '10:00',
    end_time: '11:00',
    day_offset: 1,
    status_override: 'upcoming',
    sort_order: 1,
    created_at: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'placeholder-day2-3',
    title: 'Jury Demos & Awards',
    description: 'Placeholder activity — replace with real Day 2 data.',
    location: 'Main Auditorium',
    start_time: '11:30',
    end_time: '13:00',
    day_offset: 1,
    status_override: 'upcoming',
    sort_order: 2,
    created_at: '2026-01-01T00:00:00.000Z',
  },
]
