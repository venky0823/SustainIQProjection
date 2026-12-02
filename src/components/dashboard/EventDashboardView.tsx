import { motion, type Variants } from 'framer-motion'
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
import { HeroStage } from '../voxel/HeroStage'
import { InfoPills } from '../voxel/InfoPills'
import { PixelNavbar } from '../voxel/PixelNavbar'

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

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.11, delayChildren: 0.05 },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  },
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
  const isOffline = connectionStatus === 'offline'
  const isSyncing = connectionStatus === 'connecting' || connectionStatus === 'reconnecting'

  return (
    <div
      className={`vx-page w-full transition-colors duration-500 ${
        isPreview
          ? 'h-full p-1.5'
          : 'flex min-h-screen items-stretch justify-center p-3 sm:p-4 lg:h-screen lg:overflow-hidden lg:p-6'
      }`}
      style={{ backgroundColor: theme.canvasBg }}
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className={`vx-frame flex w-full flex-col ${
          isPreview ? 'h-full rounded-[16px]' : 'max-w-[1920px] lg:h-full'
        }`}
        style={{
          backgroundColor: theme.shellBg,
          borderWidth: isPreview ? 4 : undefined,
          borderRadius: isPreview ? 14 : undefined,
        }}
      >
        {/* Browser-style chrome */}
        {!isPreview && (
          <div className="vx-browser-bar shrink-0 px-3 py-2 sm:px-4">
            <div className="flex items-center gap-1.5">
              <span className="vx-dot" style={{ backgroundColor: '#ff6b6b' }} />
              <span className="vx-dot" style={{ backgroundColor: '#f5c518' }} />
              <span className="vx-dot" style={{ backgroundColor: '#5dbb3f' }} />
            </div>

            <div className="vx-url hidden flex-1 sm:block">sustain-iq.2026 / display</div>

            <div className="ml-auto flex items-center gap-2">
              <span
                className={`hidden items-center gap-1.5 rounded-md border-2 px-2 py-1 font-pixel text-[0.34rem] uppercase tracking-wider sm:inline-flex ${
                  isOffline
                    ? 'border-amber-300/40 bg-amber-400/20 text-amber-100'
                    : 'border-[#7ed321]/40 bg-[#7ed321]/15 text-[#e6ffd0]'
                }`}
              >
                {isOffline ? (
                  <WifiOff className="h-3 w-3" />
                ) : (
                  <Wifi className={`h-3 w-3 ${isSyncing ? 'animate-pulse' : ''}`} />
                )}
                {isOffline ? 'Cached' : isSyncing ? 'Syncing' : 'Live sync'}
              </span>

              {onToggleFullscreen && (
                <button
                  type="button"
                  onClick={onToggleFullscreen}
                  title="Presentation Mode (F)"
                  aria-label={isFullscreen ? 'Exit presentation mode' : 'Enter presentation mode'}
                  className="vx-icon-btn"
                >
                  {isFullscreen ? (
                    <Minimize2 className="h-4 w-4" />
                  ) : (
                    <Maximize2 className="h-4 w-4" />
                  )}
                </button>
              )}
            </div>
          </div>
        )}

        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate="show"
          className={`flex min-h-0 flex-1 flex-col ${
            isPreview ? 'gap-1.5 p-0.5' : 'gap-3 p-3 sm:gap-4 sm:p-4 lg:gap-4 lg:p-5'
          }`}
        >
          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate="show"
            className="shrink-0"
          >
            <PixelNavbar isPreview={isPreview} />
          </motion.div>

          <div
            className={`grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-12 ${
              isPreview ? 'gap-1.5' : 'gap-3 sm:gap-4'
            }`}
          >
            <div
              className={`flex min-h-0 flex-col lg:col-span-8 ${
                isPreview ? 'gap-1.5' : 'gap-3 sm:gap-4'
              }`}
            >
              <div
                className={`min-h-0 ${
                  isPreview
                    ? 'flex-[2.1]'
                    : 'min-h-[360px] sm:min-h-[420px] lg:min-h-0 lg:flex-[2.2]'
                }`}
              >
                <motion.div
                  variants={itemVariants}
                  initial="hidden"
                  animate="show"
                  className="min-h-0"
                >
                  <HeroStage state={state} isPreview={isPreview}>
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
                  </HeroStage>
                </motion.div>
                <motion.div
                  variants={itemVariants}
                  initial="hidden"
                  animate="show"
                  className="grid shrink-0 grid-cols-1 sm:grid-cols-[1.35fr_1fr] gap-2.5 sm:gap-3 mt-2 sm:mt-3"
                >
                  <div className="min-h-0">
                    <LiveTimerPanel
                      state={state}
                      theme={theme}
                      nowMs={nowMs}
                      isPreview={isPreview}
                    />
                  </div>
                  {!isPreview && <InfoPills />}
                </motion.div>
              </div>
            </div>

            <motion.div
              variants={itemVariants}
              initial="hidden"
              animate="show"
              className={`min-h-0 lg:col-span-4 ${
                isPreview ? 'h-full' : 'min-h-[420px] sm:min-h-[520px] lg:min-h-0'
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
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
