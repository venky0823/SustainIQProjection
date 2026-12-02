import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PixelLeaf } from './PixelIcons'

const NAV_ITEMS = [
  { label: 'Home', href: '#hero' },
  { label: 'Itinerary', href: '#itinerary' },
  { label: 'PS', href: '#hero' },
  { label: 'Teams', href: '#itinerary' },
  { label: 'Updates', href: '#info' },
]

interface PixelNavbarProps {
  isPreview?: boolean
}

export function PixelNavbar({ isPreview = false }: PixelNavbarProps) {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  if (isPreview) return null

  return (
    <nav
      aria-label="Primary"
      className="vx-navbar relative flex shrink-0 items-center justify-between gap-3 px-3 py-2 sm:px-4"
    >
      <a href="#hero" onClick={close} className="flex min-w-0 items-center gap-2.5">
        <span className="vx-logo-mark flex h-9 w-9 items-center justify-center p-1.5">
          <PixelLeaf className="h-full w-full" />
        </span>
        <span className="truncate font-pixel text-[0.62rem] leading-none tracking-tight text-[#dff7cf] sm:text-[0.72rem]">
          SUSTAIN-IQ
        </span>
      </a>

      <div className="hidden items-center gap-1.5 lg:flex">
        {NAV_ITEMS.map((item) => (
          <a key={item.label} href={item.href} className="vx-pill">
            {item.label}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <Link to="/admin" className="vx-login hidden sm:inline-flex">
          <PixelLeaf className="h-3.5 w-3.5" />
          Login
        </Link>
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="vx-mobile-nav"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          className="vx-icon-btn lg:hidden"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {open && (
        <div
          id="vx-mobile-nav"
          className="absolute inset-x-0 top-[calc(100%+8px)] z-50 flex flex-col gap-1.5 rounded-xl border-[3px] border-[#0a2611] bg-[#123a1c] p-2.5 shadow-2xl lg:hidden"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={close}
              className="vx-pill w-full justify-start"
            >
              {item.label}
            </a>
          ))}
          <Link to="/admin" onClick={close} className="vx-login mt-1 w-full">
            <PixelLeaf className="h-3.5 w-3.5" />
            Login
          </Link>
        </div>
      )}
    </nav>
  )
}
