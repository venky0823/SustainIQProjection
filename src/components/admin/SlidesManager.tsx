import { useRef, useState, type DragEvent } from 'react'
import {
  ArrowDown,
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  GripVertical,
  Link2,
  Megaphone,
  Pause,
  Play,
  Plus,
  Radio,
  Star,
  Trash2,
  UploadCloud,
} from 'lucide-react'
import { resolveAssetUrl } from '../../lib/assets'
import {
  createSlide,
  deleteSlide,
  reorderSlides,
  setFirstSlide,
  updateSlide,
  uploadSlideImage,
} from '../../lib/dashboardApi'
import type {
  AnnouncementLevel,
  DashboardSlide,
  DashboardState,
  SlideObjectFit,
  SlideTransition,
} from '../../types/dashboard'

interface SlidesManagerProps {
  state: DashboardState
  slides: DashboardSlide[]
  onUpdateState: (patch: Partial<Omit<DashboardState, 'id'>>) => Promise<void>
  onNotify: (msg: string, tone?: 'success' | 'error') => void
}

export function SlidesManager({
  state,
  slides,
  onUpdateState,
  onNotify,
}: SlidesManagerProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const [uploading, setUploading] = useState(false)
  const [dragActive, setDragActive] = useState(false)
  const [draggedId, setDraggedId] = useState<string | null>(null)
  const [urlInput, setUrlInput] = useState('')
  const [urlTitle, setUrlTitle] = useState('')
  const [editingSlide, setEditingSlide] = useState<Record<string, { title: string; caption: string }>>({})

  // Local announcement draft synced with props when not editing
  const [annTitle, setAnnTitle] = useState(state.announcement_title)
  const [annMessage, setAnnMessage] = useState(state.announcement_message)
  const [annLevel, setAnnLevel] = useState<AnnouncementLevel>(state.announcement_level)

  const handleFiles = async (files: FileList | File[]) => {
    const imageFiles = Array.from(files).filter((f) => f.type.startsWith('image/'))
    if (imageFiles.length === 0) {
      onNotify('Please select valid image files (PNG, JPG, WebP, GIF, SVG).', 'error')
      return
    }
    setUploading(true)
    try {
      let nextOrder = slides.length
      for (const file of imageFiles) {
        const { publicUrl, storagePath } = await uploadSlideImage(file)
        const baseTitle = file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ')
        await createSlide({
          image_url: publicUrl,
          storage_path: storagePath,
          title: baseTitle,
          caption: '',
          object_fit: 'cover',
          sort_order: nextOrder++,
          is_first: slides.length === 0 && nextOrder === 1,
        })
      }
      onNotify(`Uploaded ${imageFiles.length} slide${imageFiles.length > 1 ? 's' : ''}.`)
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Upload failed.', 'error')
    } finally {
      setUploading(false)
      if (fileInputRef.current) fileInputRef.current.value = ''
    }
  }

  const handleAddByUrl = async () => {
    const trimmed = urlInput.trim()
    if (!trimmed) return
    try {
      await createSlide({
        image_url: trimmed,
        title: urlTitle.trim(),
        caption: '',
        object_fit: 'cover',
        sort_order: slides.length,
        is_first: slides.length === 0,
      })
      setUrlInput('')
      setUrlTitle('')
      onNotify('Added image URL to showcase.')
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Failed to add slide.', 'error')
    }
  }

  const handleDropZone = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setDragActive(false)
    if (e.dataTransfer.files?.length) {
      void handleFiles(e.dataTransfer.files)
    }
  }

  const handleReorder = async (fromIdx: number, toIdx: number) => {
    if (fromIdx === toIdx || toIdx < 0 || toIdx >= slides.length) return
    const next = [...slides]
    const [moved] = next.splice(fromIdx, 1)
    next.splice(toIdx, 0, moved)
    try {
      await reorderSlides(next.map((s) => s.id))
      onNotify('Slide order updated.')
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Failed to reorder slides.', 'error')
    }
  }

  const handleSaveMeta = async (slide: DashboardSlide) => {
    const draft = editingSlide[slide.id]
    if (!draft) return
    try {
      await updateSlide(slide.id, { title: draft.title, caption: draft.caption })
      setEditingSlide((prev) => {
        const copy = { ...prev }
        delete copy[slide.id]
        return copy
      })
      onNotify('Slide caption updated.')
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Failed to save caption.', 'error')
    }
  }

  const handleRemoteStep = async (action: 'prev' | 'next') => {
    await onUpdateState({
      slide_command_seq: (state.slide_command_seq || 0) + 1,
      slide_command_action: action,
    })
    onNotify(`Moved displays to ${action === 'next' ? 'next' : 'previous'} slide.`)
  }

  const handleProjectNow = async (slideId: string) => {
    await onUpdateState({
      active_slide_id: slideId,
      slide_command_seq: (state.slide_command_seq || 0) + 1,
      slide_command_action: 'goto',
    })
    onNotify('Projected selected slide live.')
  }

  return (
    <div className="space-y-6">
      {/* Slideshow Playback Controls */}
      <div className="rounded-2xl bg-[#161922] border border-white/10 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-white">Slideshow Playback</h2>
            <p className="text-xs text-zinc-400">
              Control live playback, interval timing, and transitions across all displays.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void handleRemoteStep('prev')}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-200 transition cursor-pointer"
              title="Previous slide on displays"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => void onUpdateState({ slideshow_paused: !state.slideshow_paused })}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
                state.slideshow_paused
                  ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
                  : 'bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/30'
              }`}
            >
              {state.slideshow_paused ? (
                <>
                  <Play className="w-3.5 h-3.5" />
                  <span>Resume</span>
                </>
              ) : (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  <span>Pause</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => void handleRemoteStep('next')}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-200 transition cursor-pointer"
              title="Next slide on displays"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1.5">
              Slide Duration ({state.slideshow_duration_sec}s)
            </label>
            <input
              type="range"
              min={3}
              max={60}
              value={state.slideshow_duration_sec}
              onChange={(e) =>
                void onUpdateState({ slideshow_duration_sec: Number(e.target.value) })
              }
              className="w-full accent-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1.5">
              Transition Style
            </label>
            <select
              value={state.slideshow_transition}
              onChange={(e) =>
                void onUpdateState({ slideshow_transition: e.target.value as SlideTransition })
              }
              className="w-full rounded-xl bg-[#0D0F15] border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
            >
              <option value="crossfade">Smooth Crossfade</option>
              <option value="slide">Horizontal Slide</option>
              <option value="zoom">Editorial Zoom Fade</option>
            </select>
          </div>

          <div className="flex flex-col justify-center gap-2">
            <label className="inline-flex items-center gap-2 text-xs text-zinc-300 cursor-pointer">
              <input
                type="checkbox"
                checked={state.slideshow_autoplay}
                onChange={(e) => void onUpdateState({ slideshow_autoplay: e.target.checked })}
                className="rounded accent-blue-500"
              />
              <span>Automatic Slideshow</span>
            </label>
            <div className="flex items-center gap-4">
              <label className="inline-flex items-center gap-2 text-xs text-zinc-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={state.show_captions}
                  onChange={(e) => void onUpdateState({ show_captions: e.target.checked })}
                  className="rounded accent-blue-500"
                />
                <span>Captions</span>
              </label>
              <label className="inline-flex items-center gap-2 text-xs text-zinc-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={state.show_slide_counter}
                  onChange={(e) => void onUpdateState({ show_slide_counter: e.target.checked })}
                  className="rounded accent-blue-500"
                />
                <span>Counter</span>
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Emergency / Priority Announcement Overlay */}
      <div className="rounded-2xl bg-[#161922] border border-white/10 p-5 space-y-3.5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-rose-500/15 text-rose-400 flex items-center justify-center">
              <Megaphone className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-white">Live Overlay Announcement</h2>
              <p className="text-xs text-zinc-400">
                Pin an urgent or informational banner over the public visual display.
              </p>
            </div>
          </div>
          <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer">
            <input
              type="checkbox"
              checked={state.announcement_active}
              onChange={(e) =>
                void onUpdateState({
                  announcement_active: e.target.checked,
                  announcement_title: annTitle,
                  announcement_message: annMessage,
                  announcement_level: annLevel,
                })
              }
              className="rounded accent-rose-500"
            />
            <span className={state.announcement_active ? 'text-rose-400' : 'text-zinc-400'}>
              {state.announcement_active ? 'Broadcasting' : 'Hidden'}
            </span>
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input
            type="text"
            value={annTitle}
            onChange={(e) => setAnnTitle(e.target.value)}
            placeholder="Announcement headline (e.g. Demo Submissions in 15m)"
            className="sm:col-span-2 rounded-xl bg-[#0D0F15] border border-white/10 px-3 py-2 text-xs text-white placeholder:text-zinc-600 focus:outline-none focus:border-blue-500"
          />
          <select
            value={annLevel}
            onChange={(e) => setAnnLevel(e.target.value as AnnouncementLevel)}
            className="rounded-xl bg-[#0D0F15] border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
          >
            <option value="info">Info Banner</option>
            <option value="highlight">Live Update</option>
            <option value="urgent">Urgent Alert</option>
          </select>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={annMessage}
            onChange={(e) => setAnnMessage(e.target.value)}
            placeholder="Optional details for participants..."
            className="flex-1 rounded-xl bg-[#0D0F15] border border-white/10 px-3 py-2 text-xs text-white placeholder:text-zinc-600 focus:outline-none focus:border-blue-500"
          />
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                void onUpdateState({
                  announcement_active: true,
                  announcement_title: annTitle,
                  announcement_message: annMessage,
                  announcement_level: annLevel,
                }).then(() => onNotify('Announcement pushed to all displays.'))
              }
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white transition cursor-pointer"
            >
              Broadcast Now
            </button>
            {state.announcement_active && (
              <button
                type="button"
                onClick={() =>
                  void onUpdateState({ announcement_active: false }).then(() =>
                    onNotify('Announcement cleared.'),
                  )
                }
                className="px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-medium text-zinc-300 transition cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Upload Dropzone & URL Adder */}
      <div className="rounded-2xl bg-[#161922] border border-white/10 p-5 space-y-4">
        <div
          onDragOver={(e) => {
            e.preventDefault()
            setDragActive(true)
          }}
          onDragLeave={() => setDragActive(false)}
          onDrop={handleDropZone}
          onClick={() => fileInputRef.current?.click()}
          className={`rounded-2xl border-2 border-dashed p-6 text-center cursor-pointer transition ${
            dragActive
              ? 'border-blue-500 bg-blue-500/10'
              : 'border-white/15 hover:border-white/30 bg-[#0D0F15]/60'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={(e) => e.target.files && void handleFiles(e.target.files)}
          />
          <UploadCloud className="w-8 h-8 text-blue-400 mx-auto mb-2" />
          <p className="text-sm font-semibold text-white">
            {uploading ? 'Uploading to Supabase Storage...' : 'Drop images here or click to upload'}
          </p>
          <p className="text-xs text-zinc-400 mt-1">
            Supports high-resolution PNG, JPG, WebP, GIF, SVG up to 15 MB. Syncs instantly.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5">
          <div className="flex-1 flex items-center gap-2 rounded-xl bg-[#0D0F15] border border-white/10 px-3 py-2">
            <Link2 className="w-4 h-4 text-zinc-500 shrink-0" />
            <input
              type="url"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="Or paste an external image URL..."
              className="w-full bg-transparent text-xs text-white placeholder:text-zinc-600 focus:outline-none"
            />
          </div>
          <input
            type="text"
            value={urlTitle}
            onChange={(e) => setUrlTitle(e.target.value)}
            placeholder="Optional title"
            className="sm:w-44 rounded-xl bg-[#0D0F15] border border-white/10 px-3 py-2 text-xs text-white placeholder:text-zinc-600 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => void handleAddByUrl()}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold text-white transition cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add URL</span>
          </button>
        </div>
      </div>

      {/* Slides List with Drag & Drop + Inline Metadata */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-white">
            Active Gallery ({slides.length})
          </h3>
          <span className="text-xs text-zinc-500">Drag cards or use arrows to reorder</span>
        </div>

        <div className="space-y-3">
          {slides.map((slide, idx) => {
            const draft = editingSlide[slide.id]
            const titleVal = draft ? draft.title : slide.title
            const captionVal = draft ? draft.caption : slide.caption
            const isDirty = Boolean(draft)

            return (
              <div
                key={slide.id}
                draggable
                onDragStart={() => setDraggedId(slide.id)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (!draggedId || draggedId === slide.id) return
                  const fromIdx = slides.findIndex((s) => s.id === draggedId)
                  if (fromIdx !== -1) void handleReorder(fromIdx, idx)
                  setDraggedId(null)
                }}
                className="rounded-2xl bg-[#161922] border border-white/10 p-3.5 flex flex-col sm:flex-row gap-4 items-start sm:items-center"
              >
                <div className="flex items-center gap-2.5 shrink-0">
                  <GripVertical className="w-4 h-4 text-zinc-500 cursor-grab hidden sm:block" />
                  <img
                    src={resolveAssetUrl(slide.image_url)}
                    alt={slide.title || 'Slide thumbnail'}
                    className="w-32 h-20 rounded-xl object-cover bg-black/40 border border-white/10"
                  />
                </div>

                <div className="flex-1 min-w-0 w-full space-y-2">
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      value={titleVal}
                      onChange={(e) =>
                        setEditingSlide((prev) => ({
                          ...prev,
                          [slide.id]: { title: e.target.value, caption: captionVal },
                        }))
                      }
                      placeholder="Slide title"
                      className="flex-1 rounded-lg bg-[#0D0F15] border border-white/10 px-2.5 py-1.5 text-xs font-medium text-white placeholder:text-zinc-600 focus:outline-none focus:border-blue-500"
                    />
                    <select
                      value={slide.object_fit}
                      onChange={(e) =>
                        void updateSlide(slide.id, {
                          object_fit: e.target.value as SlideObjectFit,
                        }).then(() => onNotify('Updated image fit mode.'))
                      }
                      className="rounded-lg bg-[#0D0F15] border border-white/10 px-2.5 py-1.5 text-xs text-zinc-300 focus:outline-none"
                    >
                      <option value="cover">Fill Frame (Cover)</option>
                      <option value="contain">Fit Full Image (Contain)</option>
                    </select>
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={captionVal}
                      onChange={(e) =>
                        setEditingSlide((prev) => ({
                          ...prev,
                          [slide.id]: { title: titleVal, caption: e.target.value },
                        }))
                      }
                      placeholder="Optional caption shown on display..."
                      className="flex-1 rounded-lg bg-[#0D0F15] border border-white/10 px-2.5 py-1.5 text-xs text-zinc-300 placeholder:text-zinc-600 focus:outline-none focus:border-blue-500"
                    />
                    {isDirty && (
                      <button
                        type="button"
                        onClick={() => void handleSaveMeta(slide)}
                        className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white cursor-pointer"
                      >
                        Save
                      </button>
                    )}
                  </div>
                </div>

                <div className="flex sm:flex-col items-center gap-1.5 shrink-0 self-end sm:self-center">
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => void handleReorder(idx, idx - 1)}
                      className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-30 text-zinc-300 cursor-pointer"
                      title="Move up"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === slides.length - 1}
                      onClick={() => void handleReorder(idx, idx + 1)}
                      className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-30 text-zinc-300 cursor-pointer"
                      title="Move down"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() =>
                        void setFirstSlide(slide.id).then(() =>
                          onNotify('Set as starting slide.'),
                        )
                      }
                      title="Set as first slide"
                      className={`p-1.5 rounded-lg border transition cursor-pointer ${
                        slide.is_first
                          ? 'bg-amber-500/20 border-amber-500/40 text-amber-300'
                          : 'bg-white/5 border-white/10 text-zinc-400 hover:text-white'
                      }`}
                    >
                      <Star className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => void handleProjectNow(slide.id)}
                      title="Project this slide immediately"
                      className="p-1.5 rounded-lg bg-blue-500/15 hover:bg-blue-500/25 border border-blue-500/30 text-blue-300 transition cursor-pointer"
                    >
                      <Radio className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        void deleteSlide(slide).then(() => onNotify('Slide removed.'))
                      }
                      title="Delete slide"
                      className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/25 text-rose-400 transition cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
