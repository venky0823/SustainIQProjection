import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  CalendarClock,
  CheckCircle2,
  ExternalLink,
  Eye,
  Images,
  LogOut,
  Monitor,
  Palette,
  Send,
  Timer,
  Wifi,
  WifiOff,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import type { User } from '@supabase/supabase-js'
import { AdminLogin } from '../components/admin/AdminLogin'
import { AppearanceManager } from '../components/admin/AppearanceManager'
import { ItineraryManager } from '../components/admin/ItineraryManager'
import { SlidesManager } from '../components/admin/SlidesManager'
import { TimerManager } from '../components/admin/TimerManager'
import { EventDashboardView } from '../components/dashboard/EventDashboardView'
import { useDashboardSync } from '../hooks/useDashboardSync'
import { useServerClock } from '../hooks/useServerClock'
import { updateDashboardState } from '../lib/dashboardApi'
import { supabase } from '../lib/supabase'
import { THEMES, type PresetThemeId } from '../lib/themes'
import type { DashboardState, ThemeId } from '../types/dashboard'

type AdminTab = 'slides' | 'timer' | 'itinerary' | 'appearance' | 'preview'

interface ToastItem {
  id: number
  message: string
  tone: 'success' | 'error'
}

export default function AdminPage() {
  const [user, setUser] = useState<User | null>(null)
  const [authLoading, setAuthLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<AdminTab>('slides')
  const [publishMode, setPublishMode] = useState<'instant' | 'draft'>('instant')
  const [draftPatch, setDraftPatch] = useState<Partial<Omit<DashboardState, 'id'>>>({})
  const [publishingDraft, setPublishingDraft] = useState(false)
  const [toasts, setToasts] = useState<ToastItem[]>([])

  const {
    state,
    slides,
    itinerary,
    loading,
    connectionStatus,
    connectedDisplays,
    refetch,
  } = useDashboardSync('admin')
  const { nowMs } = useServerClock()

  const notify = useCallback((message: string, tone: 'success' | 'error' = 'success') => {
    const id = Date.now() + Math.random()
    setToasts((prev) => [...prev.slice(-2), { id, message, tone }])
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 3200)
  }, [])

  useEffect(() => {
    if (!supabase) {
      setAuthLoading(false)
      return
    }
    const client = supabase

    const checkSession = async () => {
      const { data } = await client.auth.getSession()
      const currentUser = data.session?.user ?? null
      if (currentUser && currentUser.app_metadata?.role === 'admin') {
        setUser(currentUser)
      } else {
        setUser(null)
      }
      setAuthLoading(false)
    }

    void checkSession()

    const { data: sub } = client.auth.onAuthStateChange((_event, session) => {
      const nextUser = session?.user ?? null
      if (nextUser && nextUser.app_metadata?.role === 'admin') {
        setUser(nextUser)
      } else {
        setUser(null)
      }
    })

    return () => sub.subscription.unsubscribe()
  }, [])

  const previewState: DashboardState =
    publishMode === 'draft' ? { ...state, ...draftPatch } : state

  const hasDraftChanges = Object.keys(draftPatch).length > 0

  const handleStateUpdate = useCallback(
    async (patch: Partial<Omit<DashboardState, 'id'>>) => {
      // Transport & slide commands always go live immediately if in instant mode,
      // or stage in draft if in draft mode (except direct transport if desired; staging keeps preview exact!)
      if (publishMode === 'draft') {
        setDraftPatch((prev) => ({ ...prev, ...patch }))
        return
      }
      try {
        await updateDashboardState(patch)
      } catch (err) {
        notify(err instanceof Error ? err.message : 'Update failed.', 'error')
      }
    },
    [publishMode, notify],
  )

  const handlePublishDraft = async () => {
    if (!hasDraftChanges) return
    setPublishingDraft(true)
    try {
      await updateDashboardState(draftPatch)
      setDraftPatch({})
      notify('Draft changes published live to all displays.')
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Failed to publish draft.', 'error')
    } finally {
      setPublishingDraft(false)
    }
  }

  const handleSignOut = async () => {
    if (!supabase) return
    await supabase.auth.signOut()
    setUser(null)
  }

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#0B0D11] text-white flex items-center justify-center">
        <div className="text-sm text-zinc-400 animate-pulse">Checking admin session...</div>
      </div>
    )
  }

  if (!user) {
    return <AdminLogin onSuccess={() => void refetch()} />
  }

  const tabs: { id: AdminTab; label: string; icon: typeof Images; mobileOnly?: boolean }[] = [
    { id: 'slides', label: 'Slides & Media', icon: Images },
    { id: 'timer', label: '24h Timer', icon: Timer },
    { id: 'itinerary', label: 'Itinerary', icon: CalendarClock },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'preview', label: 'Live Preview', icon: Eye, mobileOnly: true },
  ]

  return (
    <div className="min-h-screen bg-[#0B0D11] text-[#F5F7FA]">
      {/* Top Control Header */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0E1117]/90 backdrop-blur-xl">
        <div className="max-w-[1680px] mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: state.accent_color || '#3B82F6' }}
            />
            <div>
              <h1 className="text-sm sm:text-base font-bold tracking-tight text-white">
                {state.event_title} — Control Console
              </h1>
              <p className="text-[11px] text-zinc-400 hidden sm:block">
                Signed in as {user.email}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
            {/* Realtime Sync Status Pill */}
            <div
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${
                connectionStatus === 'connected'
                  ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-300'
                  : connectionStatus === 'offline'
                    ? 'bg-rose-500/10 border-rose-500/25 text-rose-300'
                    : 'bg-amber-500/10 border-amber-500/25 text-amber-300'
              }`}
            >
              {connectionStatus === 'offline' ? (
                <WifiOff className="w-3.5 h-3.5" />
              ) : (
                <Wifi className="w-3.5 h-3.5" />
              )}
              <span>
                {connectionStatus === 'connected'
                  ? 'Live Synced'
                  : connectionStatus === 'offline'
                    ? 'Offline'
                    : 'Reconnecting...'}
              </span>
            </div>

            {/* Connected Public Displays Presence */}
            <div className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-zinc-300">
              <Monitor className="w-3.5 h-3.5 text-blue-400" />
              <span>
                {connectedDisplays} {connectedDisplays === 1 ? 'Display' : 'Displays'} Online
              </span>
            </div>

            {/* Quick Theme Switcher */}
            <div className="inline-flex items-center gap-1.5 rounded-xl bg-[#161922] border border-white/10 px-2.5 py-1">
              <Palette className="w-3.5 h-3.5 text-blue-400 shrink-0" />
              <select
                aria-label="Quick Theme Selector"
                value={previewState.theme}
                onChange={(e) => {
                  const chosen = e.target.value as ThemeId
                  if (chosen === 'custom') {
                    setActiveTab('appearance')
                    void handleStateUpdate({ theme: 'custom' })
                  } else {
                    const preset = THEMES[chosen as PresetThemeId]
                    void handleStateUpdate({
                      theme: chosen,
                      accent_color: preset.defaultAccent,
                    }).then(() => notify(`Applied ${preset.name} theme.`))
                  }
                }}
                className="bg-transparent text-xs font-medium text-zinc-200 focus:outline-none cursor-pointer"
              >
                {Object.values(THEMES).map((t) => (
                  <option key={t.id} value={t.id} className="bg-[#161922] text-white">
                    {t.name}
                  </option>
                ))}
                <option value="custom" className="bg-[#161922] text-white">
                  Custom Studio...
                </option>
              </select>
            </div>

            {/* Instant vs Draft Preview Mode */}
            <div className="inline-flex rounded-xl bg-[#161922] border border-white/10 p-0.5">
              <button
                type="button"
                onClick={() => {
                  setPublishMode('instant')
                  setDraftPatch({})
                }}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition cursor-pointer ${
                  publishMode === 'instant'
                    ? 'bg-blue-600 text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Instant Sync
              </button>
              <button
                type="button"
                onClick={() => setPublishMode('draft')}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition cursor-pointer ${
                  publishMode === 'draft'
                    ? 'bg-amber-500/25 text-amber-300'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Draft Preview
              </button>
            </div>

            {publishMode === 'draft' && hasDraftChanges && (
              <button
                type="button"
                disabled={publishingDraft}
                onClick={() => void handlePublishDraft()}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white transition cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{publishingDraft ? 'Publishing...' : 'Publish Changes'}</span>
              </button>
            )}

            <Link
              to="/display"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-zinc-200 transition"
            >
              <span>Open Display</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => void handleSignOut()}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300 hover:text-white transition cursor-pointer"
              title="Sign out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Split Console: Controls Left + Live Audience Preview Right */}
      <main className="max-w-[1680px] mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-7 space-y-5">
          {/* Tab Bar */}
          <nav className="flex flex-wrap gap-2">
            {tabs.map((tab) => {
              const Icon = tab.icon
              const active = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`${
                    tab.mobileOnly ? 'xl:hidden' : ''
                  } inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                    active
                      ? 'bg-blue-600/20 border-blue-500 text-blue-300'
                      : 'bg-[#161922] border-white/10 text-zinc-400 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              )
            })}
          </nav>

          {publishMode === 'draft' && (
            <div className="rounded-2xl bg-amber-500/10 border border-amber-500/25 px-4 py-3 flex items-center justify-between gap-3 text-xs text-amber-200">
              <span>
                <strong>Draft Preview Mode:</strong> State changes appear in the Live Preview first. Slide uploads & itinerary items still save directly.
              </span>
              {hasDraftChanges && (
                <button
                  type="button"
                  onClick={() => setDraftPatch({})}
                  className="underline text-amber-300 hover:text-white shrink-0 cursor-pointer"
                >
                  Discard Draft
                </button>
              )}
            </div>
          )}

          {/* Active Tab Content */}
          {activeTab === 'slides' && (
            <SlidesManager
              state={previewState}
              slides={slides}
              onUpdateState={handleStateUpdate}
              onNotify={notify}
            />
          )}

          {activeTab === 'timer' && (
            <TimerManager
              state={previewState}
              nowMs={nowMs}
              onUpdateState={handleStateUpdate}
              onNotify={notify}
            />
          )}

          {activeTab === 'itinerary' && (
            <ItineraryManager
              state={previewState}
              items={itinerary}
              onUpdateState={handleStateUpdate}
              onNotify={notify}
            />
          )}

          {activeTab === 'appearance' && (
            <AppearanceManager
              state={previewState}
              onUpdateState={handleStateUpdate}
              onNotify={notify}
            />
          )}

          {activeTab === 'preview' && (
            <div className="xl:hidden rounded-2xl border border-white/10 overflow-hidden h-[520px]">
              <EventDashboardView
                state={previewState}
                slides={slides}
                itinerary={itinerary}
                nowMs={nowMs}
                loading={loading}
                connectionStatus={connectionStatus}
                isPreview
              />
            </div>
          )}
        </div>

        {/* Sticky Desktop Live Audience Preview */}
        <aside className="hidden xl:block xl:col-span-5 xl:sticky xl:top-20 space-y-3">
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              <Eye className="w-4 h-4 text-blue-400" />
              <span className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                Audience Live Preview
              </span>
            </div>
            <span className="text-[11px] text-zinc-500">
              {publishMode === 'draft' && hasDraftChanges ? 'Showing staged draft' : '16:9 TV Mirror'}
            </span>
          </div>

          <div className="rounded-[24px] overflow-hidden border border-white/10 shadow-2xl aspect-[16/10] bg-black">
            <EventDashboardView
              state={previewState}
              slides={slides}
              itinerary={itinerary}
              nowMs={nowMs}
              loading={loading}
              connectionStatus={connectionStatus}
              isPreview
            />
          </div>
        </aside>
      </main>

      {/* Floating Toasts */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 pointer-events-none">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              className={`pointer-events-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-semibold shadow-xl border backdrop-blur-md ${
                toast.tone === 'error'
                  ? 'bg-rose-950/90 border-rose-500/40 text-rose-100'
                  : 'bg-zinc-900/95 border-white/15 text-white'
              }`}
            >
              <CheckCircle2
                className={`w-4 h-4 ${
                  toast.tone === 'error' ? 'text-rose-400' : 'text-emerald-400'
                }`}
              />
              <span>{toast.message}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}
