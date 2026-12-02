/**
 * Pixel-art icon primitives used by the voxel presentation layer.
 * Purely decorative SVGs — they carry no application logic.
 */

const CUBE_TONES = {
  grass: { top: '#9be564', left: '#5dbb3f', right: '#3f8d2b' },
  gold: { top: '#ffe27a', left: '#f5c518', right: '#b8890b' },
  sky: { top: '#bfe9ff', left: '#6cc4ee', right: '#3f9ac4' },
  wood: { top: '#c99a63', left: '#8b5a2b', right: '#5c3a1e' },
  berry: { top: '#ffa8b8', left: '#e8577a', right: '#a82f4d' },
  stone: { top: '#d7dde5', left: '#9aa6b2', right: '#6b7684' },
} as const

export type CubeTone = keyof typeof CUBE_TONES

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
      className={`vx-block ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M8 1 15 5 8 9 1 5Z" fill={c.top} />
      <path d="M1 5 8 9 8 15 1 11Z" fill={c.left} />
      <path d="M15 5 8 9 8 15 15 11Z" fill={c.right} />
      <path d="M8 1 8 9" stroke="rgba(255,255,255,.4)" strokeWidth=".6" />
    </svg>
  )
}

export function PixelLeaf({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={`vx-block ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <rect x="8" y="1" width="5" height="2" fill="#d6f5a8" />
      <rect x="11" y="3" width="4" height="3" fill="#7ed321" />
      <rect x="10" y="6" width="5" height="4" fill="#5dbb3f" />
      <rect x="7" y="9" width="5" height="4" fill="#3f8d2b" />
      <rect x="3" y="11" width="5" height="3" fill="#5dbb3f" />
      <rect x="5" y="13" width="7" height="2" fill="#2f7a3c" />
      <rect x="6" y="14" width="2" height="2" fill="#5c3a1e" />
      <rect x="12" y="10" width="2" height="2" fill="#2f7a3c" />
    </svg>
  )
}

export function PickaxesCross({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={`vx-block ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      {/* pickaxe 1 */}
      <g transform="rotate(45 32 32)">
        <rect x="29" y="16" width="6" height="34" fill="#8b5a2b" />
        <rect x="29" y="16" width="6" height="34" fill="none" stroke="#5c3a1e" strokeWidth="2" />
        <rect x="14" y="12" width="36" height="7" fill="#c3ccd6" stroke="#5f6b78" strokeWidth="2" />
        <rect x="10" y="17" width="8" height="9" fill="#9aa6b2" stroke="#5f6b78" strokeWidth="2" />
        <rect x="46" y="17" width="8" height="9" fill="#9aa6b2" stroke="#5f6b78" strokeWidth="2" />
      </g>
      {/* pickaxe 2 */}
      <g transform="rotate(-45 32 32)">
        <rect x="29" y="16" width="6" height="34" fill="#a9713a" />
        <rect x="29" y="16" width="6" height="34" fill="none" stroke="#5c3a1e" strokeWidth="2" />
        <rect x="14" y="12" width="36" height="7" fill="#d7dde5" stroke="#5f6b78" strokeWidth="2" />
        <rect x="10" y="17" width="8" height="9" fill="#b8c2cc" stroke="#5f6b78" strokeWidth="2" />
        <rect x="46" y="17" width="8" height="9" fill="#b8c2cc" stroke="#5f6b78" strokeWidth="2" />
      </g>
      <rect x="29" y="29" width="6" height="6" fill="#f5c518" stroke="#b8890b" strokeWidth="2" />
    </svg>
  )
}

/** Small pickaxe used as a bullet / section marker. */
export function PixelPickaxe({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={`vx-block ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <rect x="7" y="5" width="2" height="10" fill="#8b5a2b" stroke="#5c3a1e" strokeWidth=".6" />
      <rect x="2" y="2" width="12" height="3" fill="#c3ccd6" stroke="#5f6b78" strokeWidth=".6" />
      <rect x="1" y="4" width="3" height="3" fill="#9aa6b2" stroke="#5f6b78" strokeWidth=".6" />
      <rect x="12" y="4" width="3" height="3" fill="#9aa6b2" stroke="#5f6b78" strokeWidth=".6" />
    </svg>
  )
}
