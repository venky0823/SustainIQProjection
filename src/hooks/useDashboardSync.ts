import { useCallback, useEffect, useState } from 'react'
import { DEFAULT_DASHBOARD_STATE, DEFAULT_ITINERARY, DEFAULT_SLIDES } from '../lib/defaults'
import { supabase } from '../lib/supabase'
import type {
  DashboardSlide,
  DashboardState,
  ItineraryItem,
  RealtimeConnectionStatus,
} from '../types/dashboard'

const CACHE_KEY = 'sustainiq_dashboard_cache_v1'

interface CachedPayload {
  state: DashboardState
  slides: DashboardSlide[]
  itinerary: ItineraryItem[]
}

function readCache(): CachedPayload | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY)
    if (!raw) return null
    return JSON.parse(raw) as CachedPayload
  } catch {
    return null
  }
}

function writeCache(payload: CachedPayload) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(payload))
  } catch {
    // Ignore storage quota errors
  }
}

function sortSlides(list: DashboardSlide[]): DashboardSlide[] {
  return [...list].sort((a, b) => {
    if (a.is_first !== b.is_first) return a.is_first ? -1 : 1
    if (a.sort_order !== b.sort_order) return a.sort_order - b.sort_order
    return a.created_at.localeCompare(b.created_at)
  })
}

function sortItinerary(list: ItineraryItem[]): ItineraryItem[] {
  return [...list].sort((a, b) => {
    if (a.sort_order !== b.sort_order) return a.sort_order - b.sort_order
    if (a.day_offset !== b.day_offset) return a.day_offset - b.day_offset
    return a.start_time.localeCompare(b.start_time)
  })
}

export function useDashboardSync(role: 'display' | 'admin' = 'display') {
  const [initialCache] = useState<CachedPayload | null>(() => readCache())

  const [state, setState] = useState<DashboardState>(
    initialCache?.state ?? DEFAULT_DASHBOARD_STATE,
  )
  const [slides, setSlides] = useState<DashboardSlide[]>(
    initialCache?.slides ?? DEFAULT_SLIDES,
  )
  const [itinerary, setItinerary] = useState<ItineraryItem[]>(
    initialCache?.itinerary ?? DEFAULT_ITINERARY,
  )
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [connectionStatus, setConnectionStatus] =
    useState<RealtimeConnectionStatus>('connecting')
  const [connectedDisplays, setConnectedDisplays] = useState(0)
  const [connectedAdmins, setConnectedAdmins] = useState(0)

  const fetchAll = useCallback(async () => {
    if (!supabase) {
      setLoading(false)
      setConnectionStatus('offline')
      return
    }
    try {
      const [stateRes, slidesRes, itineraryRes] = await Promise.all([
        supabase.from('live_dashboard_state').select('*').eq('id', 'main').maybeSingle(),
        supabase.from('live_dashboard_slides').select('*').order('sort_order', { ascending: true }),
        supabase
          .from('live_dashboard_itinerary')
          .select('*')
          .order('sort_order', { ascending: true }),
      ])

      if (stateRes.error) throw stateRes.error
      if (slidesRes.error) throw slidesRes.error
      if (itineraryRes.error) throw itineraryRes.error

      const nextState = (stateRes.data as DashboardState | null) ?? DEFAULT_DASHBOARD_STATE
      const nextSlides = sortSlides((slidesRes.data as DashboardSlide[] | null) ?? [])
      const nextItinerary = sortItinerary((itineraryRes.data as ItineraryItem[] | null) ?? [])

      setState(nextState)
      setSlides(nextSlides)
      setItinerary(nextItinerary)
      writeCache({ state: nextState, slides: nextSlides, itinerary: nextItinerary })
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to sync with Supabase.')
    } finally {
      setLoading(false)
    }
  }, [])

  // Persist cache whenever state/slides/itinerary update via realtime
  useEffect(() => {
    if (!loading) {
      writeCache({ state, slides, itinerary })
    }
  }, [state, slides, itinerary, loading])

  useEffect(() => {
    void fetchAll()

    if (!supabase) return
    const client = supabase

    const presenceKey = `${role}-${Math.random().toString(36).slice(2, 10)}`
    const channel = client.channel('sustainiq-live-dashboard', {
      config: { presence: { key: presenceKey } },
    })

    channel
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'live_dashboard_state' },
        (payload) => {
          if (payload.eventType === 'INSERT' || payload.eventType === 'UPDATE') {
            setState(payload.new as DashboardState)
          }
        },
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'live_dashboard_slides' },
        (payload) => {
          setSlides((prev) => {
            if (payload.eventType === 'INSERT') {
              const row = payload.new as DashboardSlide
              const exists = prev.some((s) => s.id === row.id)
              return sortSlides(exists ? prev.map((s) => (s.id === row.id ? row : s)) : [...prev, row])
            }
            if (payload.eventType === 'UPDATE') {
              const row = payload.new as DashboardSlide
              return sortSlides(prev.map((s) => (s.id === row.id ? row : s)))
            }
            if (payload.eventType === 'DELETE') {
              const oldId = (payload.old as { id?: string }).id
              return prev.filter((s) => s.id !== oldId)
            }
            return prev
          })
        },
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'live_dashboard_itinerary' },
        (payload) => {
          setItinerary((prev) => {
            if (payload.eventType === 'INSERT') {
              const row = payload.new as ItineraryItem
              const exists = prev.some((i) => i.id === row.id)
              return sortItinerary(
                exists ? prev.map((i) => (i.id === row.id ? row : i)) : [...prev, row],
              )
            }
            if (payload.eventType === 'UPDATE') {
              const row = payload.new as ItineraryItem
              return sortItinerary(prev.map((i) => (i.id === row.id ? row : i)))
            }
            if (payload.eventType === 'DELETE') {
              const oldId = (payload.old as { id?: string }).id
              return prev.filter((i) => i.id !== oldId)
            }
            return prev
          })
        },
      )
      .on('presence', { event: 'sync' }, () => {
        const presenceState = channel.presenceState<{ role: 'display' | 'admin' }>()
        let displays = 0
        let admins = 0
        for (const entries of Object.values(presenceState)) {
          for (const entry of entries) {
            if (entry.role === 'display') displays += 1
            if (entry.role === 'admin') admins += 1
          }
        }
        setConnectedDisplays(displays)
        setConnectedAdmins(admins)
      })
      .subscribe(async (status) => {
        if (status === 'SUBSCRIBED') {
          setConnectionStatus('connected')
          await channel.track({ role, joinedAt: new Date().toISOString() })
        } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
          setConnectionStatus('reconnecting')
        } else if (status === 'CLOSED') {
          setConnectionStatus(navigator.onLine ? 'reconnecting' : 'offline')
        }
      })

    const handleOnline = () => {
      setConnectionStatus('reconnecting')
      void fetchAll()
    }
    const handleOffline = () => {
      setConnectionStatus('offline')
    }
    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
      void client.removeChannel(channel)
    }
  }, [fetchAll, role])

  return {
    state,
    slides,
    itinerary,
    loading,
    error,
    connectionStatus,
    connectedDisplays,
    connectedAdmins,
    refetch: fetchAll,
  }
}
