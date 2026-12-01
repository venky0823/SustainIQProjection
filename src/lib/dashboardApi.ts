import { STORAGE_BUCKET, supabase } from './supabase'
import { DEFAULT_DASHBOARD_STATE, DEFAULT_ITINERARY, DEFAULT_SLIDES } from './defaults'
import type { DashboardSlide, DashboardState, ItineraryItem } from '../types/dashboard'

function requireSupabase() {
  if (!supabase) {
    throw new Error('Supabase is not configured. Check VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.')
  }
  return supabase
}

export async function updateDashboardState(
  patch: Partial<Omit<DashboardState, 'id'>>,
): Promise<DashboardState> {
  const client = requireSupabase()
  const payload = {
    ...patch,
    updated_at: new Date().toISOString(),
  }
  const { data, error } = await client
    .from('live_dashboard_state')
    .update(payload)
    .eq('id', 'main')
    .select()
    .single()

  if (error) throw error
  return data as DashboardState
}

export async function uploadSlideImage(file: File): Promise<{ publicUrl: string; storagePath: string }> {
  const client = requireSupabase()
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_')
  const path = `slides/${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${safeName}`

  const { error: uploadError } = await client.storage
    .from(STORAGE_BUCKET)
    .upload(path, file, {
      cacheControl: '3600',
      upsert: false,
      contentType: file.type || 'image/jpeg',
    })

  if (uploadError) throw uploadError

  const { data } = client.storage.from(STORAGE_BUCKET).getPublicUrl(path)
  return {
    publicUrl: data.publicUrl,
    storagePath: path,
  }
}

export async function createSlide(slide: {
  image_url: string
  storage_path?: string | null
  title?: string
  caption?: string
  object_fit?: 'cover' | 'contain'
  sort_order: number
  is_first?: boolean
}): Promise<DashboardSlide> {
  const client = requireSupabase()
  const { data, error } = await client
    .from('live_dashboard_slides')
    .insert({
      image_url: slide.image_url,
      storage_path: slide.storage_path ?? null,
      title: slide.title ?? '',
      caption: slide.caption ?? '',
      object_fit: slide.object_fit ?? 'cover',
      sort_order: slide.sort_order,
      is_first: Boolean(slide.is_first),
    })
    .select()
    .single()

  if (error) throw error
  return data as DashboardSlide
}

export async function updateSlide(
  id: string,
  patch: Partial<Omit<DashboardSlide, 'id' | 'created_at'>>,
): Promise<DashboardSlide> {
  const client = requireSupabase()
  const { data, error } = await client
    .from('live_dashboard_slides')
    .update(patch)
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data as DashboardSlide
}

export async function setFirstSlide(id: string): Promise<void> {
  const client = requireSupabase()
  const { error: resetError } = await client
    .from('live_dashboard_slides')
    .update({ is_first: false })
    .neq('id', id)
  if (resetError) throw resetError

  const { error: setError } = await client
    .from('live_dashboard_slides')
    .update({ is_first: true })
    .eq('id', id)
  if (setError) throw setError
}

export async function reorderSlides(orderedIds: string[]): Promise<void> {
  const client = requireSupabase()
  await Promise.all(
    orderedIds.map((id, idx) =>
      client
        .from('live_dashboard_slides')
        .update({ sort_order: idx })
        .eq('id', id)
        .then(({ error }) => {
          if (error) throw error
        }),
    ),
  )
}

export async function deleteSlide(slide: DashboardSlide): Promise<void> {
  const client = requireSupabase()
  const { error } = await client.from('live_dashboard_slides').delete().eq('id', slide.id)
  if (error) throw error

  if (slide.storage_path) {
    await client.storage.from(STORAGE_BUCKET).remove([slide.storage_path])
  }
}

export async function createItineraryItem(
  item: Omit<ItineraryItem, 'id' | 'created_at'>,
): Promise<ItineraryItem> {
  const client = requireSupabase()
  const { data, error } = await client
    .from('live_dashboard_itinerary')
    .insert(item)
    .select()
    .single()

  if (error) throw error
  return data as ItineraryItem
}

export async function updateItineraryItem(
  id: string,
  patch: Partial<Omit<ItineraryItem, 'id' | 'created_at'>>,
): Promise<ItineraryItem> {
  const client = requireSupabase()
  const { data, error } = await client
    .from('live_dashboard_itinerary')
    .update(patch)
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data as ItineraryItem
}

export async function deleteItineraryItem(id: string): Promise<void> {
  const client = requireSupabase()
  const { error } = await client.from('live_dashboard_itinerary').delete().eq('id', id)
  if (error) throw error
}

export async function reorderItineraryItems(orderedIds: string[]): Promise<void> {
  const client = requireSupabase()
  await Promise.all(
    orderedIds.map((id, idx) =>
      client
        .from('live_dashboard_itinerary')
        .update({ sort_order: idx })
        .eq('id', id)
        .then(({ error }) => {
          if (error) throw error
        }),
    ),
  )
}

export async function resetDashboardToDefaults(): Promise<void> {
  const client = requireSupabase()
  const { id: _id, updated_at: _upd, ...stateDefaults } = DEFAULT_DASHBOARD_STATE

  const { error: stateErr } = await client
    .from('live_dashboard_state')
    .update({ ...stateDefaults, updated_at: new Date().toISOString() })
    .eq('id', 'main')
  if (stateErr) throw stateErr

  // Replace slides with defaults
  const { data: existingSlides } = await client.from('live_dashboard_slides').select('*')
  const pathsToRemove = (existingSlides ?? [])
    .map((s) => s.storage_path)
    .filter((p): p is string => Boolean(p))
  if (pathsToRemove.length > 0) {
    await client.storage.from(STORAGE_BUCKET).remove(pathsToRemove)
  }
  await client.from('live_dashboard_slides').delete().neq('id', '00000000-0000-0000-0000-000000000000')
  const { error: slidesErr } = await client.from('live_dashboard_slides').insert(
    DEFAULT_SLIDES.map(({ id: _sid, created_at: _ca, ...rest }) => rest),
  )
  if (slidesErr) throw slidesErr

  // Replace itinerary with defaults
  await client.from('live_dashboard_itinerary').delete().neq('id', '00000000-0000-0000-0000-000000000000')
  const { error: itErr } = await client.from('live_dashboard_itinerary').insert(
    DEFAULT_ITINERARY.map(({ id: _iid, created_at: _ica, ...rest }) => rest),
  )
  if (itErr) throw itErr
}
