import { motion } from 'framer-motion'
import { Maximize2, Minimize2, Wifi, WifiOff } from 'lucide-react'
import { getThemeTokens } from '../../lib/themes'
import type {
  DashboardSlide,
  DashboardState,
  ItineraryItem,
  RealtimeConnectionStatus,
} from '../../types/dashboard'
import { ImageShowcasePanel } from './ImageShowcasePanel'
import { ItineraryPanel } from './ItineraryPanel'
import { LiveTimerPanel } from './LiveTimerPanel'

interface EventDashboardViewProps {
  state: DashboardState
  slides: DashboardSlide[]
  itinerary: ItineraryItem[]
  nowMs: number
  loading?: boolean
  connectionStatus?: RealtimeConnectionStatus
  isPreview?: boolean
  isFullscreen?: boolean
  onToggleFullscreen?: () => void
}

export function EventDashboardView({
  state,
  slides,
  itinerary,
  nowMs,
  loading = false,
  connectionStatus = 'connected',
  isPreview = false,
  isFullscreen = false,
  onToggleFullscreen,
}: EventDashboardViewProps) {
  const theme = getThemeTokens(state.theme, state.custom_theme)
  const accent = state.accent_color || theme.defaultAccent

  return (
    <div
      className={`w-full transition-colors duration-500 ${
        isPreview
          ? 'h-full p-2.5'
          : 'min-h-screen lg:h-screen lg:overflow-hidden p-3 sm:p-5 lg:p-6 flex items-stretch justify-center'
      }`}
      style={{ backgroundColor: theme.canvasBg, color: theme.textPrimary }}
    >
      {/* Large Rounded Outer Frame (matching wireframe proportion) */}
      <motion.div
        initial={isPreview ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className={`w-full flex flex-col ${
          isPreview
            ? 'h-full rounded-[22px] p-2.5 gap-2.5'
            : 'max-w-[1920px] rounded-[28px] sm:rounded-[34px] p-3.5 sm:p-5 lg:p-6 gap-3.5 sm:gap-4 lg:gap-5 lg:h-full'
        }`}
        style={{
          backgroundColor: theme.shellBg,
          border: `1px solid ${theme.shellBorder}`,
          boxShadow: theme.shellShadow,
        }}
      >
        {/* Ultra-minimal event identity strip */}
        <header className="flex items-center justify-between gap-3 px-1 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <span
              className="w-2.5 h-2.5 rounded-full shrink-0"
              style={{ backgroundColor: accent }}
            />
            <span
              className={`font-bold tracking-tight uppercase truncate ${
                isPreview ? 'text-[11px]' : 'text-sm sm:text-base'
              }`}
              style={{ color: theme.textPrimary }}
            >
              {state.event_title || 'SUSTAIN IQ'}
            </span>
            {state.event_subtitle && (
              <span
                className={`hidden sm:inline truncate ${
                  isPreview ? 'text-[10px]' : 'text-xs sm:text-sm'
                }`}
                style={{ color: theme.textMuted }}
              >
                — {state.event_subtitle}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {connectionStatus !== 'connected' && (
              <span
                className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium"
                style={{ backgroundColor: theme.pillBg, color: '#F59E0B' }}
              >
                {connectionStatus === 'offline' ? (
                  <WifiOff className="w-3 h-3" />
                ) : (
                  <Wifi className="w-3 h-3 animate-pulse" />
                )}
                <span>{connectionStatus === 'offline' ? 'Cached' : 'Syncing'}</span>
              </span>
            )}

            {!isPreview && onToggleFullscreen && (
              <button
                type="button"
                onClick={onToggleFullscreen}
                title="Presentation Mode (F)"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium transition opacity-70 hover:opacity-100"
                style={{ backgroundColor: theme.pillBg, color: theme.pillText }}
              >
                {isFullscreen ? (
                  <>
                    <Minimize2 className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Exit Fullscreen</span>
                  </>
                ) : (
                  <>
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Present</span>
                  </>
                )}
              </button>
            )}
          </div>
        </header>

        {/* Three-Section Wireframe Grid:
            Left Column (~65%): Section A (Image Display) top + Section B (24h Timer) bottom
            Right Column (~35%): Section C (Daily Itinerary) full height */}
        <div
          className={`flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 ${
            isPreview ? 'gap-2.5' : 'gap-3.5 sm:gap-4 lg:gap-5'
          }`}
        >
          {/* Left Column */}
          <div
            className={`lg:col-span-8 flex flex-col min-h-0 ${
              isPreview ? 'gap-2.5' : 'gap-3.5 sm:gap-4 lg:gap-5'
            }`}
          >
            {/* Section A: Large Image Display */}
            <div
              className={`min-h-0 ${
                isPreview
                  ? 'flex-[2.2]'
                  : 'aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:flex-[2.35]'
              }`}
            >
              <ImageShowcasePanel
                state={state}
                slides={slides}
                theme={theme}
                loading={loading}
                interactive={!isPreview}
                isPreview={isPreview}
                onToggleLocalFullscreen={onToggleFullscreen}
                isFullscreen={isFullscreen}
              />
            </div>

            {/* Section B: Live 24-Hour Timer */}
            <div
              className={`min-h-0 ${
                isPreview ? 'flex-1' : 'min-h-[170px] sm:min-h-[190px] lg:min-h-0 lg:flex-1'
              }`}
            >
              <LiveTimerPanel
                state={state}
                theme={theme}
                nowMs={nowMs}
                isPreview={isPreview}
              />
            </div>
          </div>

          {/* Right Column: Section C: Daily Itinerary */}
          <div
            className={`lg:col-span-4 min-h-0 ${
              isPreview ? 'h-full' : 'h-[480px] sm:h-[540px] lg:h-full'
            }`}
          >
            <ItineraryPanel
              state={state}
              items={itinerary}
              theme={theme}
              nowMs={nowMs}
              loading={loading}
              isPreview={isPreview}
            />
          </div>
        </div>
      </motion.div>
    </div>
  )
}
