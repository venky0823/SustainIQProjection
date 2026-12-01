import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

/**
 * Maintains a server-synchronized millisecond clock (serverNowMs) ticking every second
 * on exact second boundaries, compensating for local device clock skew.
 */
export function useServerClock() {
  const [serverOffsetMs, setServerOffsetMs] = useState(0)
  const [nowMs, setNowMs] = useState(() => Date.now())

  const syncServerOffset = useCallback(async () => {
    if (!supabase) return
    try {
      const t0 = Date.now()
      const { data, error } = await supabase.rpc('get_server_time')
      const t1 = Date.now()
      if (!error && typeof data === 'string') {
        const serverMs = new Date(data).getTime()
        if (!Number.isNaN(serverMs)) {
          const rttHalf = (t1 - t0) / 2
          setServerOffsetMs(serverMs + rttHalf - t1)
        }
      }
    } catch {
      // Keep previous offset if temporarily offline
    }
  }, [])

  useEffect(() => {
    void syncServerOffset()
    const resyncId = window.setInterval(() => {
      void syncServerOffset()
    }, 60_000)
    return () => window.clearInterval(resyncId)
  }, [syncServerOffset])

  useEffect(() => {
    let timerId: number | undefined
    const tick = () => {
      const adjusted = Date.now() + serverOffsetMs
      setNowMs(adjusted)
      const msUntilNextSecond = 1000 - (adjusted % 1000) + 12
      timerId = window.setTimeout(tick, msUntilNextSecond)
    }
    tick()
    return () => {
      if (timerId) window.clearTimeout(timerId)
    }
  }, [serverOffsetMs])

  return { nowMs, serverOffsetMs, syncServerOffset }
}
