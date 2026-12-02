export type ThemeId =
  | 'voxel-cream'
  | 'editorial-light'
  | 'obsidian-dark'
  | 'sustain-emerald'
  | 'linear-lavender'
  | 'nordic-mist'
  | 'midnight-cobalt'
  | 'warm-terracotta'
  | 'monochrome-ink'
  | 'custom'

export interface CustomThemeConfig {
  mode: 'light' | 'dark'
  canvasBg: string
  shellBg: string
  cardBg: string
  textPrimary: string
}

export type SlideTransition = 'crossfade' | 'slide' | 'zoom'
export type SlideObjectFit = 'cover' | 'contain'
export type TimerMode = 'countdown' | 'countup'
export type TimerStatus = 'idle' | 'running' | 'paused' | 'completed'
export type AnnouncementLevel = 'info' | 'highlight' | 'urgent'
export type ItineraryStatusOverride = 'auto' | 'completed' | 'active' | 'upcoming'
export type ComputedItineraryStatus = 'completed' | 'active' | 'upcoming'

export interface DashboardState {
  id: string
  event_title: string
  event_subtitle: string
  theme: ThemeId
  accent_color: string
  slideshow_autoplay: boolean
  slideshow_paused: boolean
  slideshow_duration_sec: number
  slideshow_transition: SlideTransition
  show_captions: boolean
  show_slide_counter: boolean
  show_ist_clock: boolean
  active_slide_id: string | null
  slide_command_seq: number
  slide_command_action: string | null
  timer_mode: TimerMode
  timer_label: string
  timer_status: TimerStatus
  timer_duration_ms: number
  timer_elapsed_ms: number
  timer_started_at: string | null
  timer_target_at: string | null
  schedule_autoscroll: boolean
  announcement_active: boolean
  announcement_title: string
  announcement_message: string
  announcement_level: AnnouncementLevel
  presentation_lock: boolean
  custom_theme: CustomThemeConfig | null
  updated_at: string
}

export interface DashboardSlide {
  id: string
  image_url: string
  storage_path: string | null
  title: string
  caption: string
  object_fit: SlideObjectFit
  sort_order: number
  is_first: boolean
  created_at: string
}

export interface ItineraryItem {
  id: string
  title: string
  description: string
  location: string
  start_time: string // HH:MM (24h IST)
  end_time: string   // HH:MM (24h IST)
  day_offset: number // 0 = Day 1, 1 = Day 2
  status_override: ItineraryStatusOverride
  sort_order: number
  created_at: string
}

export type RealtimeConnectionStatus = 'connecting' | 'connected' | 'reconnecting' | 'offline'

export interface DashboardBundle {
  state: DashboardState
  slides: DashboardSlide[]
  itinerary: ItineraryItem[]
}
