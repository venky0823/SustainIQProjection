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
          <div className="vx-page flex min-h-screen items-center justify-center p-6">
            <div className="vx-wood px-6 py-4 font-pixel text-[0.6rem] leading-relaxed text-[#5c3a1e]">
              LOADING SUSTAIN-IQ...
            </div>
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
