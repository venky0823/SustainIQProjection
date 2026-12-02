/**
 * Custom Pixel-Art SVG Icon Set (Placeholder / Code-Generated Artwork).
 *
 * All graphics are crisp inline SVGs (`shapeRendering="crispEdges"`).
 * Decorative icons set `aria-hidden="true"` and `focusable="false"`.
 * Replace any component here with custom raster/SVG artwork at any time.
 */

import { CUBE_TONES, type CubeTone } from './cubeTones'
export type { CubeTone } from './cubeTones'

export function VoxelCube({
  tone = 'grass',
  className = '',
}: {
  tone?: CubeTone
  className?: string
}) {
  const c = CUBE_TONES[tone]
  return (
    <svg
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={`vx-block ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M8 1 15 5 8 9 1 5Z" fill={c.top} />
      <path d="M1 5 8 9 8 15 1 11Z" fill={c.left} />
      <path d="M15 5 8 9 8 15 15 11Z" fill={c.right} />
      <path d="M8 1 15 5 15 11 8 15 1 11 1 5Z" fill="none" stroke={c.outline} strokeWidth="0.7" />
      <rect x="6" y="3" width="2" height="1" fill="#ffffff" opacity="0.35" />
      <rect x="3" y="8" width="2" height="2" fill="#000000" opacity="0.12" />
      <rect x="10" y="9" width="2" height="2" fill="#000000" opacity="0.18" />
    </svg>
  )
}

export function PixelLeaf({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={`vx-block ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <rect x="8" y="1" width="5" height="2" fill="#d6f5a8" />
      <rect x="11" y="3" width="4" height="3" fill="#7ed321" />
      <rect x="8" y="3" width="3" height="3" fill="#9be564" />
      <rect x="6" y="5" width="4" height="4" fill="#5dbb3f" />
      <rect x="10" y="6" width="5" height="4" fill="#3f8d2b" />
      <rect x="3" y="8" width="4" height="4" fill="#7ed321" />
      <rect x="7" y="9" width="5" height="4" fill="#2f7a3c" />
      <rect x="3" y="11" width="5" height="3" fill="#5dbb3f" />
      <rect x="5" y="13" width="7" height="2" fill="#1f5a2a" />
      <rect x="8" y="7" width="1" height="6" fill="#d6f5a8" opacity="0.65" />
      <rect x="6" y="14" width="2" height="2" fill="#5c3a1e" />
    </svg>
  )
}

export function PixelCalendar({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={`vx-block ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <rect x="2" y="3" width="12" height="12" fill="#2b2118" />
      <rect x="4" y="1" width="2" height="3" fill="#f5c518" />
      <rect x="10" y="1" width="2" height="3" fill="#f5c518" />
      <rect x="3" y="4" width="10" height="3" fill="#7ed321" />
      <rect x="3" y="7" width="10" height="7" fill="#f8ebcb" />
      <rect x="4" y="8" width="2" height="2" fill="#8b5a2b" />
      <rect x="7" y="8" width="2" height="2" fill="#8b5a2b" />
      <rect x="10" y="8" width="2" height="2" fill="#5dbb3f" />
      <rect x="4" y="11" width="2" height="2" fill="#8b5a2b" />
      <rect x="7" y="11" width="2" height="2" fill="#e8577a" />
      <rect x="10" y="11" width="2" height="2" fill="#8b5a2b" />
    </svg>
  )
}

export function PixelPin({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={`vx-block ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <rect x="5" y="1" width="6" height="2" fill="#ff8fa3" />
      <rect x="3" y="3" width="10" height="5" fill="#e8577a" />
      <rect x="4" y="8" width="8" height="3" fill="#c9385b" />
      <rect x="6" y="11" width="4" height="2" fill="#a82f4d" />
      <rect x="7" y="13" width="2" height="2" fill="#7d1d35" />
      <rect x="6" y="4" width="4" height="4" fill="#fffdf5" />
      <rect x="7" y="5" width="2" height="2" fill="#2b2118" />
    </svg>
  )
}

export function PixelHourglass({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={`vx-block ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <rect x="3" y="1" width="10" height="2" fill="#8b5a2b" />
      <rect x="3" y="13" width="10" height="2" fill="#8b5a2b" />
      <rect x="4" y="3" width="8" height="3" fill="#bfe9ff" />
      <rect x="5" y="4" width="6" height="2" fill="#f5c518" />
      <rect x="6" y="6" width="4" height="2" fill="#6cc4ee" />
      <rect x="7" y="7" width="2" height="2" fill="#ffe680" />
      <rect x="6" y="8" width="4" height="2" fill="#6cc4ee" />
      <rect x="4" y="10" width="8" height="3" fill="#bfe9ff" />
      <rect x="5" y="11" width="6" height="2" fill="#f5c518" />
      <rect x="4" y="3" width="1" height="10" fill="#5c3a1e" />
      <rect x="11" y="3" width="1" height="10" fill="#5c3a1e" />
    </svg>
  )
}

export function PixelChest({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={`vx-block ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <rect x="1" y="2" width="14" height="12" fill="#3b220d" />
      <rect x="2" y="3" width="12" height="4" fill="#c99a63" />
      <rect x="2" y="4" width="12" height="3" fill="#a9713a" />
      <rect x="2" y="7" width="12" height="1" fill="#2b1908" />
      <rect x="2" y="8" width="12" height="5" fill="#8b5a2b" />
      <rect x="6" y="6" width="4" height="4" fill="#d7dde5" />
      <rect x="7" y="7" width="2" height="2" fill="#f5c518" />
      <rect x="3" y="3" width="2" height="1" fill="#ffe680" />
    </svg>
  )
}

export function PixelCraftingTable({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={`vx-block ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <rect x="1" y="1" width="14" height="14" fill="#3f2812" />
      {/* 3x3 top grid */}
      <rect x="2" y="2" width="12" height="5" fill="#c99a63" />
      <rect x="3" y="3" width="2" height="1" fill="#5c3a1e" />
      <rect x="7" y="3" width="2" height="1" fill="#5c3a1e" />
      <rect x="11" y="3" width="2" height="1" fill="#5c3a1e" />
      <rect x="3" y="5" width="2" height="1" fill="#5c3a1e" />
      <rect x="7" y="5" width="2" height="1" fill="#5c3a1e" />
      <rect x="11" y="5" width="2" height="1" fill="#5c3a1e" />
      {/* plank side */}
      <rect x="2" y="7" width="12" height="7" fill="#8b5a2b" />
      <rect x="2" y="10" width="12" height="1" fill="#5c3a1e" />
      <rect x="4" y="8" width="2" height="4" fill="#9aa6b2" />
      <rect x="10" y="8" width="2" height="4" fill="#5c3a1e" />
    </svg>
  )
}

export function PixelBook({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={`vx-block ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <rect x="2" y="2" width="12" height="12" fill="#123a1c" />
      <rect x="3" y="2" width="2" height="12" fill="#2f7a3c" />
      <rect x="5" y="3" width="8" height="9" fill="#5dbb3f" />
      <rect x="6" y="4" width="6" height="4" fill="#f5c518" />
      <rect x="5" y="11" width="8" height="2" fill="#f8ebcb" />
      <rect x="9" y="11" width="2" height="4" fill="#e8577a" />
    </svg>
  )
}

export function PixelFlag({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={`vx-block ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <rect x="2" y="1" width="2" height="14" fill="#8b5a2b" />
      <rect x="2" y="1" width="2" height="2" fill="#f5c518" />
      <rect x="4" y="2" width="10" height="7" fill="#5dbb3f" />
      <rect x="4" y="2" width="5" height="3" fill="#7ed321" />
      <rect x="9" y="5" width="5" height="4" fill="#2f7a3c" />
      <rect x="6" y="4" width="4" height="3" fill="#f5c518" />
    </svg>
  )
}

export function PixelPickaxe({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={`vx-block ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <rect x="7" y="5" width="2" height="10" fill="#8b5a2b" />
      <rect x="7" y="5" width="1" height="10" fill="#b07a45" />
      <rect x="2" y="2" width="12" height="3" fill="#6cc4ee" />
      <rect x="4" y="2" width="8" height="1" fill="#bfe9ff" />
      <rect x="1" y="4" width="3" height="3" fill="#3f9ac4" />
      <rect x="12" y="4" width="3" height="3" fill="#3f9ac4" />
    </svg>
  )
}

export function PickaxesCross({
  className = '',
  animated = true,
}: {
  className?: string
  animated?: boolean
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      shapeRendering="crispEdges"
      className={`vx-block ${animated ? 'vx-pickaxe-idle' : ''} ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      {/* pickaxe 1 */}
      <g transform="rotate(45 32 32)">
        <rect x="29" y="15" width="6" height="36" fill="#8b5a2b" />
        <rect x="29" y="15" width="6" height="36" fill="none" stroke="#5c3a1e" strokeWidth="2" />
        <rect x="14" y="11" width="36" height="7" fill="#6cc4ee" stroke="#1a5678" strokeWidth="2" />
        <rect x="18" y="12" width="28" height="2" fill="#bfe9ff" />
        <rect x="10" y="16" width="8" height="9" fill="#3f9ac4" stroke="#1a5678" strokeWidth="2" />
        <rect x="46" y="16" width="8" height="9" fill="#3f9ac4" stroke="#1a5678" strokeWidth="2" />
      </g>
      {/* pickaxe 2 */}
      <g transform="rotate(-45 32 32)">
        <rect x="29" y="15" width="6" height="36" fill="#a9713a" />
        <rect x="29" y="15" width="6" height="36" fill="none" stroke="#5c3a1e" strokeWidth="2" />
        <rect x="14" y="11" width="36" height="7" fill="#d7dde5" stroke="#4c5662" strokeWidth="2" />
        <rect x="18" y="12" width="28" height="2" fill="#ffffff" />
        <rect x="10" y="16" width="8" height="9" fill="#9aa6b2" stroke="#4c5662" strokeWidth="2" />
        <rect x="46" y="16" width="8" height="9" fill="#9aa6b2" stroke="#4c5662" strokeWidth="2" />
      </g>
      <rect x="28" y="28" width="8" height="8" fill="#f5c518" stroke="#8a5a00" strokeWidth="2" />
      <rect x="30" y="30" width="3" height="3" fill="#fff6c9" />
    </svg>
  )
}

export function PixelSignal({
  offline = false,
  className = '',
}: {
  offline?: boolean
  className?: string
}) {
  return (
    <svg
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={`vx-block ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <rect x="2" y="10" width="3" height="4" fill={offline ? '#9ca3af' : '#7ed321'} />
      <rect x="6" y="7" width="3" height="7" fill={offline ? '#6b7280' : '#7ed321'} />
      <rect x="10" y="3" width="3" height="11" fill={offline ? '#4b5563' : '#9be564'} />
      {offline && (
        <>
          <rect x="2" y="3" width="3" height="3" fill="#ef4444" />
          <rect x="5" y="6" width="3" height="3" fill="#ef4444" />
          <rect x="8" y="9" width="3" height="3" fill="#ef4444" />
        </>
      )}
    </svg>
  )
}

export function PixelFullscreen({
  exit = false,
  className = '',
}: {
  exit?: boolean
  className?: string
}) {
  return (
    <svg
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={`vx-block ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      {exit ? (
        <>
          <path d="M5 2v4H1v-2h2V2h2zm6 0v2h2v2h-4V2h2zM1 10h4v4H3v-2H1v-2zm10 0h4v2h-2v2h-2v-4z" fill="currentColor" />
        </>
      ) : (
        <>
          <path d="M2 2h4v2H4v2H2V2zm8 0h4v4h-2V4h-2V2zM2 10h2v2h2v2H2v-4zm10 2v-2h2v4h-4v-2h2z" fill="currentColor" />
        </>
      )}
    </svg>
  )
}

export function PixelMenu({
  open = false,
  className = '',
}: {
  open?: boolean
  className?: string
}) {
  return (
    <svg
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={`vx-block ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      {open ? (
        <>
          <rect x="3" y="3" width="2" height="2" fill="currentColor" />
          <rect x="5" y="5" width="2" height="2" fill="currentColor" />
          <rect x="7" y="7" width="2" height="2" fill="currentColor" />
          <rect x="9" y="5" width="2" height="2" fill="currentColor" />
          <rect x="11" y="3" width="2" height="2" fill="currentColor" />
          <rect x="5" y="9" width="2" height="2" fill="currentColor" />
          <rect x="3" y="11" width="2" height="2" fill="currentColor" />
          <rect x="9" y="9" width="2" height="2" fill="currentColor" />
          <rect x="11" y="11" width="2" height="2" fill="currentColor" />
        </>
      ) : (
        <>
          <rect x="2" y="3" width="12" height="2" fill="currentColor" />
          <rect x="2" y="7" width="12" height="2" fill="currentColor" />
          <rect x="2" y="11" width="12" height="2" fill="currentColor" />
        </>
      )}
    </svg>
  )
}

export function PixelAlert({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={`vx-block ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <rect x="7" y="1" width="2" height="2" fill="#f5c518" />
      <rect x="5" y="3" width="6" height="3" fill="#f5c518" />
      <rect x="3" y="6" width="10" height="4" fill="#f5c518" />
      <rect x="2" y="10" width="12" height="4" fill="#d99b00" />
      <rect x="7" y="5" width="2" height="4" fill="#2b2118" />
      <rect x="7" y="11" width="2" height="2" fill="#2b2118" />
    </svg>
  )
}
