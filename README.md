# Sustain IQ — Live Event Control & Display Dashboard

A real-time, two-device live event display and administration system built with React, TypeScript, Tailwind CSS, Framer Motion, and Supabase (Postgres, Realtime, Auth, and Storage).

## Architecture & Routes

- **`/display`** (and **`/`**): Public Display view designed for 1920x1080 TVs, projectors, and responsive screens. Zero admin controls, auto-syncing slideshow, live 24-hour synchronized timer, live `Asia/Kolkata` (IST) itinerary with automatic `NOW` detection and auto-scroll, overlay announcements, and fullscreen Presentation Mode (`F` key).
- **`/admin`**: Role-protected Administrator Control Console (`app_metadata.role === 'admin'`) featuring:
  - Drag-and-drop multi-image upload to Supabase Storage (`dashboard-media`), URL slide additions, drag-to-reorder, inline captions, `object-fit` toggle, and live slide projection.
  - Live Overlay Announcement broadcaster (`Info`, `Highlight`, `Urgent`).
  - Synchronized 24-hour Countdown & Count-Up Timer controls with server clock offset calibration, IST deadline targeting, and quick adjustments.
  - Full Daily Itinerary CRUD with automatic IST clock tracking, manual overrides, and drag-to-reorder.
  - Theme selector (`Editorial Light`, `Obsidian Control`, `Sustain IQ Emerald`, `Linear Lavender`), accent color presets, Instant Sync vs Draft Preview mode, and a live 16:9 Audience Preview pane.

## Environment Setup

1. Copy `.env.example` to `.env.local` and configure:
   ```env
   VITE_SUPABASE_URL=https://your-project-ref.supabase.co
   VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
   ```
2. Apply `supabase/migrations/001_live_dashboard.sql` to your Supabase project.
3. Ensure an admin user exists in Supabase Auth with `app_metadata.role = "admin"`.

## Local Development

```bash
npm install
npm run dev
```

- Public Display: `http://localhost:5173/display`
- Admin Console: `http://localhost:5173/admin`
