-- Sustain IQ Live Event Dashboard Schema Migration

CREATE OR REPLACE FUNCTION public.is_dashboard_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT COALESCE((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', false);
$$;

CREATE OR REPLACE FUNCTION public.get_server_time()
RETURNS timestamptz
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT now();
$$;

GRANT EXECUTE ON FUNCTION public.get_server_time() TO anon, authenticated;

CREATE TABLE IF NOT EXISTS public.live_dashboard_state (
  id TEXT PRIMARY KEY DEFAULT 'main',
  event_title TEXT NOT NULL DEFAULT 'SUSTAIN IQ',
  event_subtitle TEXT NOT NULL DEFAULT '24-Hour Innovation & Sustainability Sprint',
  theme TEXT NOT NULL DEFAULT 'editorial-light',
  accent_color TEXT NOT NULL DEFAULT '#2563EB',
  slideshow_autoplay BOOLEAN NOT NULL DEFAULT true,
  slideshow_paused BOOLEAN NOT NULL DEFAULT false,
  slideshow_duration_sec INTEGER NOT NULL DEFAULT 7,
  slideshow_transition TEXT NOT NULL DEFAULT 'crossfade',
  show_captions BOOLEAN NOT NULL DEFAULT true,
  show_slide_counter BOOLEAN NOT NULL DEFAULT true,
  show_ist_clock BOOLEAN NOT NULL DEFAULT true,
  active_slide_id UUID NULL,
  slide_command_seq INTEGER NOT NULL DEFAULT 0,
  slide_command_action TEXT NULL,
  timer_mode TEXT NOT NULL DEFAULT 'countdown',
  timer_label TEXT NOT NULL DEFAULT '24-HOUR INNOVATION COUNTDOWN',
  timer_status TEXT NOT NULL DEFAULT 'idle',
  timer_duration_ms BIGINT NOT NULL DEFAULT 86400000,
  timer_elapsed_ms BIGINT NOT NULL DEFAULT 0,
  timer_started_at TIMESTAMPTZ NULL,
  timer_target_at TIMESTAMPTZ NULL,
  schedule_autoscroll BOOLEAN NOT NULL DEFAULT true,
  announcement_active BOOLEAN NOT NULL DEFAULT false,
  announcement_title TEXT NOT NULL DEFAULT '',
  announcement_message TEXT NOT NULL DEFAULT '',
  announcement_level TEXT NOT NULL DEFAULT 'info',
  presentation_lock BOOLEAN NOT NULL DEFAULT true,
  custom_theme JSONB NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.live_dashboard_slides (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  image_url TEXT NOT NULL,
  storage_path TEXT NULL,
  title TEXT NOT NULL DEFAULT '',
  caption TEXT NOT NULL DEFAULT '',
  object_fit TEXT NOT NULL DEFAULT 'cover',
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_first BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.live_dashboard_itinerary (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  location TEXT NOT NULL DEFAULT '',
  start_time TEXT NOT NULL,
  end_time TEXT NOT NULL,
  day_offset INTEGER NOT NULL DEFAULT 0,
  status_override TEXT NOT NULL DEFAULT 'auto',
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.live_dashboard_state ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.live_dashboard_slides ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.live_dashboard_itinerary ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read dashboard state" ON public.live_dashboard_state FOR SELECT USING (true);
CREATE POLICY "Admin write dashboard state" ON public.live_dashboard_state FOR ALL USING (public.is_dashboard_admin()) WITH CHECK (public.is_dashboard_admin());

CREATE POLICY "Public read dashboard slides" ON public.live_dashboard_slides FOR SELECT USING (true);
CREATE POLICY "Admin write dashboard slides" ON public.live_dashboard_slides FOR ALL USING (public.is_dashboard_admin()) WITH CHECK (public.is_dashboard_admin());

CREATE POLICY "Public read dashboard itinerary" ON public.live_dashboard_itinerary FOR SELECT USING (true);
CREATE POLICY "Admin write dashboard itinerary" ON public.live_dashboard_itinerary FOR ALL USING (public.is_dashboard_admin()) WITH CHECK (public.is_dashboard_admin());

ALTER TABLE public.live_dashboard_state REPLICA IDENTITY FULL;
ALTER TABLE public.live_dashboard_slides REPLICA IDENTITY FULL;
ALTER TABLE public.live_dashboard_itinerary REPLICA IDENTITY FULL;

ALTER PUBLICATION supabase_realtime ADD TABLE public.live_dashboard_state;
ALTER PUBLICATION supabase_realtime ADD TABLE public.live_dashboard_slides;
ALTER PUBLICATION supabase_realtime ADD TABLE public.live_dashboard_itinerary;

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'dashboard-media',
  'dashboard-media',
  true,
  15728640,
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml']
)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public read dashboard-media" ON storage.objects FOR SELECT USING (bucket_id = 'dashboard-media');
CREATE POLICY "Admin insert dashboard-media" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'dashboard-media' AND public.is_dashboard_admin());
CREATE POLICY "Admin update dashboard-media" ON storage.objects FOR UPDATE USING (bucket_id = 'dashboard-media' AND public.is_dashboard_admin());
CREATE POLICY "Admin delete dashboard-media" ON storage.objects FOR DELETE USING (bucket_id = 'dashboard-media' AND public.is_dashboard_admin());
