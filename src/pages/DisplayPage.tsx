import { useCallback, useEffect, useState } from 'react'
import { EventDashboardView } from '../components/dashboard/EventDashboardView'
import { useDashboardSync } from '../hooks/useDashboardSync'
import { useServerClock } from '../hooks/useServerClock'

export function DisplayPage() {
  const { state, slides, itinerary, loading, connectionStatus } = useDashboardSync('display')
  const { nowMs } = useServerClock()
  const [isFullscreen, setIsFullscreen] = useState(false)

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen()
      } else {
        await document.exitFullscreen()
      }
    } catch {
      // Browser may block fullscreen if not user-initiated
    }
  }, [])

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement))
    }
    document.addEventListener('fullscreenchange', onFsChange)
    return () => document.removeEventListener('fullscreenchange', onFsChange)
  }, [])

  // Keyboard shortcut 'F' for Presentation Mode
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return
      if (e.key === 'f' || e.key === 'F') {
        e.preventDefault()
        void toggleFullscreen()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [toggleFullscreen])

  // Prevent accidental navigation away from the live display
  useEffect(() => {
    if (!state.presentation_lock && !isFullscreen) return
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault()
      e.returnValue = ''
    }
    window.addEventListener('beforeunload', onBeforeUnload)
    return () => window.removeEventListener('beforeunload', onBeforeUnload)
  }, [state.presentation_lock, isFullscreen])

  // Keep display screen awake during long-running events (when supported)
  useEffect(() => {
    let wakeLock: { release: () => Promise<void> } | null = null
    const requestWakeLock = async () => {
      try {
        const nav = navigator as Navigator & {
          wakeLock?: { request: (type: 'screen') => Promise<{ release: () => Promise<void> }> }
        }
        if (nav.wakeLock && document.visibilityState === 'visible') {
          wakeLock = await nav.wakeLock.request('screen')
        }
      } catch {
        // Ignore unsupported or denied wake lock
      }
    }
    void requestWakeLock()
    const onVis = () => {
      if (document.visibilityState === 'visible') void requestWakeLock()
    }
    document.addEventListener('visibilitychange', onVis)
    return () => {
      document.removeEventListener('visibilitychange', onVis)
      if (wakeLock) void wakeLock.release().catch(() => {})
    }
  }, [])

  return (
    <EventDashboardView
      state={state}
      slides={slides}
      itinerary={itinerary}
      nowMs={nowMs}
      loading={loading}
      connectionStatus={connectionStatus}
      isFullscreen={isFullscreen}
      onToggleFullscreen={toggleFullscreen}
    />
  )
}
