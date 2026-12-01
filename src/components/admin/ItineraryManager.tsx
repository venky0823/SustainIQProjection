import { useState, type FormEvent } from 'react'
import { ArrowDown, ArrowUp, Edit3, GripVertical, Plus, Trash2 } from 'lucide-react'
import {
  createItineraryItem,
  deleteItineraryItem,
  reorderItineraryItems,
  updateItineraryItem,
} from '../../lib/dashboardApi'
import type {
  DashboardState,
  ItineraryItem,
  ItineraryStatusOverride,
} from '../../types/dashboard'

interface ItineraryManagerProps {
  state: DashboardState
  items: ItineraryItem[]
  onUpdateState: (patch: Partial<Omit<DashboardState, 'id'>>) => Promise<void>
  onNotify: (msg: string, tone?: 'success' | 'error') => void
}

export function ItineraryManager({
  state,
  items,
  onUpdateState,
  onNotify,
}: ItineraryManagerProps) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [location, setLocation] = useState('')
  const [startTime, setStartTime] = useState('14:00')
  const [endTime, setEndTime] = useState('15:00')
  const [dayOffset, setDayOffset] = useState(0)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [draggedId, setDraggedId] = useState<string | null>(null)

  const startEdit = (item: ItineraryItem) => {
    setEditingId(item.id)
    setTitle(item.title)
    setDescription(item.description)
    setLocation(item.location)
    setStartTime(item.start_time)
    setEndTime(item.end_time)
    setDayOffset(item.day_offset)
  }

  const resetForm = () => {
    setEditingId(null)
    setTitle('')
    setDescription('')
    setLocation('')
    setStartTime('14:00')
    setEndTime('15:00')
    setDayOffset(0)
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return

    try {
      if (editingId) {
        await updateItineraryItem(editingId, {
          title: title.trim(),
          description: description.trim(),
          location: location.trim(),
          start_time: startTime,
          end_time: endTime,
          day_offset: dayOffset,
        })
        onNotify('Activity updated.')
      } else {
        await createItineraryItem({
          title: title.trim(),
          description: description.trim(),
          location: location.trim(),
          start_time: startTime,
          end_time: endTime,
          day_offset: dayOffset,
          status_override: 'auto',
          sort_order: items.length,
        })
        onNotify('Activity added to live itinerary.')
      }
      resetForm()
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Failed to save activity.', 'error')
    }
  }

  const handleReorder = async (fromIdx: number, toIdx: number) => {
    if (fromIdx === toIdx || toIdx < 0 || toIdx >= items.length) return
    const next = [...items]
    const [moved] = next.splice(fromIdx, 1)
    next.splice(toIdx, 0, moved)
    try {
      await reorderItineraryItems(next.map((i) => i.id))
      onNotify('Itinerary order updated.')
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Failed to reorder.', 'error')
    }
  }

  return (
    <div className="space-y-6">
      {/* Add / Edit Activity Form */}
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl bg-[#161922] border border-white/10 p-5 space-y-4"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-white">
            {editingId ? 'Edit Activity' : 'Add Activity'}
          </h2>
          <label className="inline-flex items-center gap-2 text-xs text-zinc-300 cursor-pointer">
            <input
              type="checkbox"
              checked={state.schedule_autoscroll}
              onChange={(e) => void onUpdateState({ schedule_autoscroll: e.target.checked })}
              className="rounded accent-blue-500"
            />
            <span>Auto-scroll to NOW item</span>
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Activity title (e.g. Mentor Checkpoint)"
            className="rounded-xl bg-[#0D0F15] border border-white/10 px-3 py-2 text-xs text-white placeholder:text-zinc-600 focus:outline-none focus:border-blue-500"
          />
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Location (optional, e.g. Main Auditorium)"
            className="rounded-xl bg-[#0D0F15] border border-white/10 px-3 py-2 text-xs text-white placeholder:text-zinc-600 focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="block text-[11px] text-zinc-400 mb-1">Start (IST)</label>
            <input
              type="time"
              required
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              className="w-full rounded-xl bg-[#0D0F15] border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-[11px] text-zinc-400 mb-1">End (IST)</label>
            <input
              type="time"
              required
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              className="w-full rounded-xl bg-[#0D0F15] border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-[11px] text-zinc-400 mb-1">Event Day</label>
            <select
              value={dayOffset}
              onChange={(e) => setDayOffset(Number(e.target.value))}
              className="w-full rounded-xl bg-[#0D0F15] border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
            >
              <option value={0}>Day 1</option>
              <option value={1}>Day 2 (Overnight)</option>
            </select>
          </div>
        </div>

        <textarea
          rows={2}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Short description..."
          className="w-full rounded-xl bg-[#0D0F15] border border-white/10 px-3 py-2 text-xs text-white placeholder:text-zinc-600 focus:outline-none focus:border-blue-500"
        />

        <div className="flex items-center gap-2">
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white transition cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{editingId ? 'Save Changes' : 'Add Activity'}</span>
          </button>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-zinc-300 cursor-pointer"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* Activities List */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-white">Schedule Items ({items.length})</h3>
          <span className="text-xs text-zinc-500">Auto-detects status via IST or manual override</span>
        </div>

        {items.map((item, idx) => (
          <div
            key={item.id}
            draggable
            onDragStart={() => setDraggedId(item.id)}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => {
              if (!draggedId || draggedId === item.id) return
              const fromIdx = items.findIndex((i) => i.id === draggedId)
              if (fromIdx !== -1) void handleReorder(fromIdx, idx)
              setDraggedId(null)
            }}
            className="rounded-2xl bg-[#161922] border border-white/10 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div className="flex items-start gap-2.5 min-w-0">
              <GripVertical className="w-4 h-4 text-zinc-500 mt-0.5 cursor-grab shrink-0 hidden sm:block" />
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-tabular text-xs font-semibold text-blue-400">
                    {item.start_time} – {item.end_time}
                  </span>
                  {item.day_offset > 0 && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/5 text-zinc-400">
                      Day {item.day_offset + 1}
                    </span>
                  )}
                  {item.location && (
                    <span className="text-[11px] text-zinc-400">• {item.location}</span>
                  )}
                </div>
                <p className="text-sm font-semibold text-white truncate mt-0.5">{item.title}</p>
                {item.description && (
                  <p className="text-xs text-zinc-400 line-clamp-1">{item.description}</p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-center">
              <select
                value={item.status_override}
                onChange={(e) =>
                  void updateItineraryItem(item.id, {
                    status_override: e.target.value as ItineraryStatusOverride,
                  }).then(() => onNotify(`Status set to ${e.target.value}.`))
                }
                className="rounded-lg bg-[#0D0F15] border border-white/10 px-2 py-1.5 text-[11px] text-zinc-200 focus:outline-none"
              >
                <option value="auto">Auto (IST)</option>
                <option value="active">Force NOW</option>
                <option value="completed">Mark Done</option>
                <option value="upcoming">Upcoming</option>
              </select>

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
                disabled={idx === items.length - 1}
                onClick={() => void handleReorder(idx, idx + 1)}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-30 text-zinc-300 cursor-pointer"
                title="Move down"
              >
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => startEdit(item)}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-300 cursor-pointer"
                title="Edit"
              >
                <Edit3 className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  void deleteItineraryItem(item.id).then(() =>
                    onNotify('Activity deleted.'),
                  )
                }
                className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 cursor-pointer"
                title="Delete"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
