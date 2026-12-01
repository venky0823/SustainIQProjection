import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Info,
  Maximize2,
  Megaphone,
  Minimize2,
  Pause,
  Play,
} from 'lucide-react'
import { resolveAssetUrl } from '../../lib/assets'
import type { ThemeTokens } from '../../lib/themes'
import type { DashboardSlide, DashboardState } from '../../types/dashboard'

interface ImageShowcasePanelProps {
  state: DashboardState
  slides: DashboardSlide[]
  theme: ThemeTokens
  loading?: boolean
  interactive?: boolean
  isPreview?: boolean
  onToggleLocalFullscreen?: () => void
  isFullscreen?: boolean
}

export function ImageShowcasePanel({
  state,
  slides,
  theme,
  loading = false,
  interactive = true,
  isPreview = false,
  onToggleLocalFullscreen,
  isFullscreen = false,
}: ImageShowcasePanelProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [localPaused, setLocalPaused] = useState(false)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const lastCommandSeqRef = useRef<number>(state.slide_command_seq ?? 0)
  const lastActiveIdRef = useRef<string | null>(state.active_slide_id ?? null)

  const orderedSlides = useMemo(() => {
    if (slides.length === 0) return []
    const firstIdx = slides.findIndex((s) => s.is_first)
    if (firstIdx <= 0) return slides
    return [slides[firstIdx], ...slides.slice(0, firstIdx), ...slides.slice(firstIdx + 1)]
  }, [slides])

  const safeIndex =
    orderedSlides.length === 0
      ? 0
      : currentIndex >= orderedSlides.length
        ? 0
        : currentIndex

  // Sync explicit slide jump or prev/next commands from admin
  useEffect(() => {
    if (orderedSlides.length === 0) return
    const seqChanged = state.slide_command_seq !== lastCommandSeqRef.current
    const activeChanged = state.active_slide_id !== lastActiveIdRef.current

    if (seqChanged) {
      lastCommandSeqRef.current = state.slide_command_seq
      if (state.slide_command_action === 'next') {
        setDirection(1)
        setCurrentIndex((prev) => (prev + 1) % orderedSlides.length)
        return
      }
      if (state.slide_command_action === 'prev') {
        setDirection(-1)
        setCurrentIndex((prev) => (prev - 1 + orderedSlides.length) % orderedSlides.length)
        return
      }
    }

    if ((seqChanged || activeChanged) && state.active_slide_id) {
      lastActiveIdRef.current = state.active_slide_id
      const idx = orderedSlides.findIndex((s) => s.id === state.active_slide_id)
      if (idx !== -1) {
        setDirection((prev) => prev)
        setCurrentIndex(idx)
      }
    }
  }, [state.active_slide_id, state.slide_command_seq, state.slide_command_action, orderedSlides])

  const goNext = useCallback(() => {
    if (orderedSlides.length <= 1) return
    setDirection(1)
    setCurrentIndex((prev) => (prev + 1) % orderedSlides.length)
  }, [orderedSlides.length])

  const goPrev = useCallback(() => {
    if (orderedSlides.length <= 1) return
    setDirection(-1)
    setCurrentIndex((prev) => (prev - 1 + orderedSlides.length) % orderedSlides.length)
  }, [orderedSlides.length])

  const isEffectivePaused = state.slideshow_paused || localPaused || !state.slideshow_autoplay

  // Automatic slideshow timer
  useEffect(() => {
    if (isEffectivePaused || orderedSlides.length <= 1) return
    const durationMs = Math.max(2, Number(state.slideshow_duration_sec) || 7) * 1000
    const id = window.setInterval(goNext, durationMs)
    return () => window.clearInterval(id)
  }, [isEffectivePaused, orderedSlides.length, state.slideshow_duration_sec, goNext])

  // Keyboard shortcuts on public display
  useEffect(() => {
    if (!interactive || isPreview) return
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return
      if (e.code === 'ArrowRight') {
        e.preventDefault()
        goNext()
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault()
        goPrev()
      } else if (e.code === 'Space') {
        e.preventDefault()
        setLocalPaused((p) => !p)
      } else if (e.key === 'Escape' && lightboxOpen) {
        setLightboxOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [interactive, isPreview, goNext, goPrev, lightboxOpen])

  const currentSlide = orderedSlides[safeIndex]
  const accent = state.accent_color || theme.defaultAccent

  const transitionVariants = {
    initial: (dir: number) => {
      if (state.slideshow_transition === 'slide') {
        return { opacity: 0, x: dir > 0 ? 48 : -48, scale: 1 }
      }
      if (state.slideshow_transition === 'zoom') {
        return { opacity: 0, scale: 1.045, x: 0 }
      }
      return { opacity: 0, x: 0, scale: 1 }
    },
    animate: { opacity: 1, x: 0, scale: 1 },
    exit: (dir: number) => {
      if (state.slideshow_transition === 'slide') {
        return { opacity: 0, x: dir > 0 ? -48 : 48, scale: 1 }
      }
      if (state.slideshow_transition === 'zoom') {
        return { opacity: 0, scale: 0.985, x: 0 }
      }
      return { opacity: 0, x: 0, scale: 1 }
    },
  }

  return (
    <>
      <section
        aria-label="Event Visual Showcase"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative w-full h-full overflow-hidden rounded-[22px] select-none flex items-center justify-center"
        style={{
          backgroundColor: theme.cardBg,
          border: `1px solid ${theme.cardBorder}`,
          boxShadow: theme.cardShadow,
        }}
      >
        {loading && orderedSlides.length === 0 ? (
          <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-8 animate-pulse">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center"
              style={{ backgroundColor: theme.pillBg }}
            >
              <ImageIcon className="w-6 h-6" style={{ color: theme.textMuted }} />
            </div>
            <div className="h-3 w-40 rounded-full" style={{ backgroundColor: theme.pillBg }} />
          </div>
        ) : !currentSlide ? (
          <div className="w-full h-full flex flex-col items-center justify-center text-center px-8 py-12">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
              style={{ backgroundColor: theme.pillBg }}
            >
              <ImageIcon className="w-7 h-7" style={{ color: theme.textMuted }} />
            </div>
            <p className="text-lg font-semibold tracking-tight" style={{ color: theme.textPrimary }}>
              No showcase visuals uploaded yet
            </p>
            <p className="text-sm mt-1 max-w-md" style={{ color: theme.textSecondary }}>
              Upload slides from the admin console to project them here in real time.
            </p>
          </div>
        ) : (
          <>
            <AnimatePresence initial={false} custom={direction} mode="sync">
              <motion.div
                key={currentSlide.id}
                custom={direction}
                variants={transitionVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 w-full h-full"
              >
                {currentSlide.object_fit === 'contain' && (
                  <img
                    src={resolveAssetUrl(currentSlide.image_url)}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-35 pointer-events-none"
                  />
                )}
                <img
                  src={resolveAssetUrl(currentSlide.image_url)}
                  alt={currentSlide.title || currentSlide.caption || 'Event showcase visual'}
                  onClick={() => interactive && !isPreview && setLightboxOpen(true)}
                  className={`relative w-full h-full ${
                    currentSlide.object_fit === 'contain' ? 'object-contain p-3 sm:p-5' : 'object-cover'
                  } ${interactive && !isPreview ? 'cursor-zoom-in' : ''}`}
                />
              </motion.div>
            </AnimatePresence>

            {/* Subtle top gradient & metadata bar */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/35 via-black/10 to-transparent" />

            {/* Top-left subtle slide counter */}
            {state.show_slide_counter && orderedSlides.length > 0 && (
              <div className="absolute top-3.5 left-3.5 sm:top-4 sm:left-4 z-10 flex items-center gap-2">
                <div className="px-3 py-1 rounded-full bg-black/45 backdrop-blur-md border border-white/15 text-white text-xs font-tabular font-semibold tracking-wider flex items-center gap-2">
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{
                      backgroundColor: isEffectivePaused ? '#F59E0B' : '#10B981',
                    }}
                  />
                  <span>
                    {String(safeIndex + 1).padStart(2, '0')} /{' '}
                    {String(orderedSlides.length).padStart(2, '0')}
                  </span>
                  {isEffectivePaused && (
                    <span className="text-[10px] uppercase tracking-widest text-amber-300">
                      Paused
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* Top-right subtle hover controls (display convenience, no admin edits) */}
            {interactive && !isPreview && (
              <div
                className={`absolute top-3.5 right-3.5 sm:top-4 sm:right-4 z-10 flex items-center gap-1.5 transition-opacity duration-300 ${
                  isHovered ? 'opacity-100' : 'opacity-0'
                }`}
              >
                {orderedSlides.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous slide"
                      className="p-2 rounded-full bg-black/50 hover:bg-black/70 text-white border border-white/15 backdrop-blur-md transition"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setLocalPaused((p) => !p)}
                      aria-label={isEffectivePaused ? 'Resume slideshow' : 'Pause slideshow'}
                      className="p-2 rounded-full bg-black/50 hover:bg-black/70 text-white border border-white/15 backdrop-blur-md transition"
                    >
                      {isEffectivePaused ? (
                        <Play className="w-4 h-4" />
                      ) : (
                        <Pause className="w-4 h-4" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next slide"
                      className="p-2 rounded-full bg-black/50 hover:bg-black/70 text-white border border-white/15 backdrop-blur-md transition"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}
                {onToggleLocalFullscreen && (
                  <button
                    type="button"
                    onClick={onToggleLocalFullscreen}
                    aria-label={isFullscreen ? 'Exit presentation mode' : 'Enter presentation mode'}
                    title="Toggle Fullscreen (F)"
                    className="p-2 rounded-full bg-black/50 hover:bg-black/70 text-white border border-white/15 backdrop-blur-md transition"
                  >
                    {isFullscreen ? (
                      <Minimize2 className="w-4 h-4" />
                    ) : (
                      <Maximize2 className="w-4 h-4" />
                    )}
                  </button>
                )}
              </div>
            )}

            {/* Bottom scrim + captions + progress pills */}
            {(state.show_captions && (currentSlide.title || currentSlide.caption)) ||
            orderedSlides.length > 1 ? (
              <div className="pointer-events-none absolute inset-x-0 bottom-0 pt-16 pb-4 px-4 sm:px-6 bg-gradient-to-t from-black/75 via-black/35 to-transparent z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                {state.show_captions && (currentSlide.title || currentSlide.caption) ? (
                  <motion.div
                    key={`caption-${currentSlide.id}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35 }}
                    className="max-w-2xl"
                  >
                    {currentSlide.title && (
                      <h2
                        className={`font-semibold tracking-tight text-white leading-snug ${
                          isPreview ? 'text-xs' : 'text-base sm:text-xl'
                        }`}
                      >
                        {currentSlide.title}
                      </h2>
                    )}
                    {currentSlide.caption && (
                      <p
                        className={`text-white/80 leading-relaxed mt-0.5 line-clamp-2 ${
                          isPreview ? 'text-[10px]' : 'text-xs sm:text-sm'
                        }`}
                      >
                        {currentSlide.caption}
                      </p>
                    )}
                  </motion.div>
                ) : (
                  <div />
                )}

                {orderedSlides.length > 1 && (
                  <div className="pointer-events-auto flex items-center gap-1.5 shrink-0">
                    {orderedSlides.map((slide, idx) => {
                      const active = idx === safeIndex
                      return (
                        <button
                          key={slide.id}
                          type="button"
                          onClick={() => {
                            if (!interactive || isPreview) return
                            setDirection(idx > safeIndex ? 1 : -1)
                            setCurrentIndex(idx)
                          }}
                          aria-label={`Go to slide ${idx + 1}`}
                          className="h-1.5 rounded-full transition-all duration-300"
                          style={{
                            width: active ? (isPreview ? 16 : 26) : isPreview ? 5 : 7,
                            backgroundColor: active ? accent : 'rgba(255,255,255,0.38)',
                          }}
                        />
                      )
                    })}
                  </div>
                )}
              </div>
            ) : null}
          </>
        )}

        {/* Emergency / Priority Announcement Overlay */}
        <AnimatePresence>
          {state.announcement_active && (state.announcement_title || state.announcement_message) && (
            <motion.div
              initial={{ opacity: 0, y: -16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-4 top-14 sm:inset-x-6 sm:top-16 z-20"
            >
              <div
                className={`rounded-2xl px-4 py-3.5 sm:px-5 sm:py-4 border backdrop-blur-xl shadow-2xl flex items-start gap-3.5 ${
                  state.announcement_level === 'urgent'
                    ? 'bg-rose-950/90 border-rose-400/40 text-rose-50'
                    : state.announcement_level === 'highlight'
                      ? 'bg-blue-950/90 border-blue-400/40 text-blue-50'
                      : 'bg-zinc-900/90 border-white/20 text-zinc-50'
                }`}
              >
                <div
                  className={`p-2 rounded-xl shrink-0 mt-0.5 ${
                    state.announcement_level === 'urgent'
                      ? 'bg-rose-500/20 text-rose-300'
                      : state.announcement_level === 'highlight'
                        ? 'bg-blue-500/20 text-blue-300'
                        : 'bg-white/10 text-white'
                  }`}
                >
                  {state.announcement_level === 'urgent' ? (
                    <AlertTriangle className="w-5 h-5" />
                  ) : state.announcement_level === 'highlight' ? (
                    <Megaphone className="w-5 h-5" />
                  ) : (
                    <Info className="w-5 h-5" />
                  )}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] opacity-80">
                      {state.announcement_level === 'urgent'
                        ? 'Urgent Broadcast'
                        : state.announcement_level === 'highlight'
                          ? 'Live Update'
                          : 'Announcement'}
                    </span>
                  </div>
                  {state.announcement_title && (
                    <p className="font-bold text-sm sm:text-lg leading-snug mt-0.5">
                      {state.announcement_title}
                    </p>
                  )}
                  {state.announcement_message && (
                    <p className="text-xs sm:text-sm opacity-90 mt-0.5 leading-relaxed">
                      {state.announcement_message}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Lightbox Modal for full-resolution viewing */}
      <AnimatePresence>
        {lightboxOpen && currentSlide && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close fullscreen preview"
              className="absolute top-5 right-5 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition"
            >
              <Minimize2 className="w-5 h-5" />
            </button>
            <motion.img
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              src={resolveAssetUrl(currentSlide.image_url)}
              alt={currentSlide.title || 'Fullscreen visual'}
              onClick={(e) => e.stopPropagation()}
              className="max-w-full max-h-[90vh] object-contain rounded-2xl shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
