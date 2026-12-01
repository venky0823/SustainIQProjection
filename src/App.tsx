import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { DisplayPage } from './pages/DisplayPage'

const AdminPage = lazy(() => import('./pages/AdminPage'))

export function App() {
  const basename = import.meta.env.BASE_URL || '/'

  return (
    <BrowserRouter basename={basename}>
      <Suspense
        fallback={
          <div className="min-h-screen bg-[#111318] text-zinc-300 flex items-center justify-center text-sm font-medium">
            Loading Sustain IQ Dashboard...
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<DisplayPage />} />
          <Route path="/display" element={<DisplayPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="*" element={<Navigate to="/display" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

export default App
