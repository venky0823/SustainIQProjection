/**
 * Layered Isometric Voxel Hero Landscape (Code-Generated Placeholder Art).
 *
 * Depth layers:
 * 1. Sky gradient + soft sun halo + light rays
 * 2. Multi-tier drifting isometric clouds
 * 3. Far & mid isometric-shaded stepped hills
 * 4. Voxel-cube trees with swaying canopies & rotating wind turbines
 * 5. Isometric-shaded foreground grass/dirt cubes with pixel noise flecks
 * 6. Animated cascading waterfall & splash foam
 * 7. Idle-bobbing blocky explorer + floating pollen/firefly particles + subtle vignette
 */

interface VoxelBlockProps {
  x: number
  y: number
  w: number
  h: number
  d?: number
  top: string
  left: string
  right: string
  noise?: boolean
}

/** Single isometric-shaded 3-face block: lighter top, mid left, darker right. */
function VoxelBlock({ x, y, w, h, d = 14, top, left, right, noise = false }: VoxelBlockProps) {
  const half = w / 2
  return (
    <g transform={`translate(${x} ${y})`}>
      <polygon points={`0,${d} ${half},0 ${w},${d} ${half},${d * 2}`} fill={top} />
      <polygon points={`0,${d} ${half},${d * 2} ${half},${d * 2 + h} 0,${d + h}`} fill={left} />
      <polygon points={`${w},${d} ${half},${d * 2} ${half},${d * 2 + h} ${w},${d + h}`} fill={right} />
      {noise && (
        <g opacity="0.22">
          <rect x={half - 10} y={d - 4} width="6" height="4" fill="#ffffff" />
          <rect x={half - 16} y={d + h * 0.45} width="6" height="6" fill="#000000" />
          <rect x={half + 8} y={d + h * 0.35} width="6" height="6" fill="#000000" />
        </g>
      )}
    </g>
  )
}

function VoxelTree({ x, y, scale = 1, delay = '0s' }: { x: number; y: number; scale?: number; delay?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* trunk with 3-face shading */}
      <rect x="-12" y="34" width="14" height="58" fill="#8b5a2b" />
      <rect x="2" y="34" width="10" height="58" fill="#5c3a1e" />
      <rect x="-12" y="34" width="24" height="58" fill="none" stroke="#3b220d" strokeWidth="3" />
      {/* swaying leafy cube tiers */}
      <g className="vx-leaf-sway" style={{ animationDelay: delay }}>
        <VoxelBlock x={-52} y={-2} w={104} h={34} d={16} top="#7ed321" left="#3f8d2b" right="#266424" noise />
        <VoxelBlock x={-38} y={-34} w={76} h={28} d={14} top="#9be564" left="#5dbb3f" right="#2f7a3c" noise />
        <VoxelBlock x={-22} y={-60} w={44} h={20} d={10} top="#b8f57f" left="#7ed321" right="#3f8d2b" />
      </g>
    </g>
  )
}

function Turbine({ x, baseY, towerH, scale = 1, delay = '0s' }: { x: number; baseY: number; towerH: number; scale?: number; delay?: string }) {
  return (
    <g transform={`translate(${x} ${baseY}) scale(${scale}) translate(0 ${-towerH})`}>
      {/* tower left/right isometric faces */}
      <rect x="-11" y="0" width="12" height={towerH} fill="#edf2f7" />
      <rect x="1" y="0" width="10" height={towerH} fill="#cbd5e1" />
      <rect x="-11" y="0" width="22" height={towerH} fill="none" stroke="#8594a3" strokeWidth="3" />
      {/* base pedestal */}
      <rect x="-18" y={towerH - 18} width="18" height="18" fill="#9aa6b2" />
      <rect x="0" y={towerH - 18} width="18" height="18" fill="#6b7684" />
      <rect x="-18" y={towerH - 18} width="36" height="18" fill="none" stroke="#475569" strokeWidth="3" />
      {/* rotor */}
      <g className="vx-turbine" style={{ animationDelay: delay }}>
        <circle r="118" fill="none" />
        <g>
          <rect x="-5" y="-118" width="6" height="114" fill="#ffffff" />
          <rect x="1" y="-118" width="4" height="114" fill="#cbd5e1" />
          <rect x="-5" y="-118" width="10" height="114" fill="none" stroke="#94a3b8" strokeWidth="2.5" />
        </g>
        <g transform="rotate(120)">
          <rect x="-5" y="-118" width="6" height="114" fill="#ffffff" />
          <rect x="1" y="-118" width="4" height="114" fill="#cbd5e1" />
          <rect x="-5" y="-118" width="10" height="114" fill="none" stroke="#94a3b8" strokeWidth="2.5" />
        </g>
        <g transform="rotate(240)">
          <rect x="-5" y="-118" width="6" height="114" fill="#ffffff" />
          <rect x="1" y="-118" width="4" height="114" fill="#cbd5e1" />
          <rect x="-5" y="-118" width="10" height="114" fill="none" stroke="#94a3b8" strokeWidth="2.5" />
        </g>
        <rect x="-16" y="-16" width="32" height="32" fill="#f8fafc" stroke="#94a3b8" strokeWidth="4" />
        <rect x="-7" y="-7" width="14" height="14" fill="#f5c518" />
        <rect x="-5" y="-5" width="6" height="6" fill="#fff6c9" />
      </g>
    </g>
  )
}

export function HeroVoxelScene({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      className={`absolute inset-0 h-full w-full ${className}`}
      aria-hidden="true"
      focusable="false"
      shapeRendering="crispEdges"
    >
      <defs>
        <linearGradient id="vx-sky-grad" x1="0" y1="0" x2="0" y2="900" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#56b2eb" />
          <stop offset="48%" stopColor="#aee2ff" />
          <stop offset="100%" stopColor="#e4f7d4" />
        </linearGradient>

        <radialGradient id="vx-sun-halo" cx="1344" cy="120" r="340" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fff7bf" stopOpacity="0.82" />
          <stop offset="40%" stopColor="#ffe57f" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#ffe57f" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="vx-ray" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff9d6" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#fff9d6" stopOpacity="0" />
        </linearGradient>

        <linearGradient id="vx-water-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d8f4ff" />
          <stop offset="40%" stopColor="#5dc2ef" />
          <stop offset="100%" stopColor="#2c8ab8" />
        </linearGradient>

        <radialGradient id="vx-vignette" cx="50%" cy="48%" r="68%">
          <stop offset="62%" stopColor="#0b1a2e" stopOpacity="0" />
          <stop offset="100%" stopColor="#091a14" stopOpacity="0.34" />
        </radialGradient>
      </defs>

      {/* Layer 1: Sky + Sun Halo + Light Rays */}
      <rect width="1600" height="900" fill="url(#vx-sky-grad)" />
      <circle cx="1344" cy="120" r="340" fill="url(#vx-sun-halo)" />

      {/* Diagonal sunlight rays */}
      <g opacity="0.75">
        <polygon points="1280,150 1350,180 860,720 680,680" fill="url(#vx-ray)" />
        <polygon points="1340,180 1420,210 1160,780 990,760" fill="url(#vx-ray)" />
      </g>

      {/* Blocky sun with stepped pixel corona */}
      <g>
        <rect x="1280" y="56" width="128" height="128" fill="#ffd84d" opacity="0.45" />
        <rect x="1296" y="72" width="96" height="96" fill="#ffd84d" />
        <rect x="1312" y="88" width="64" height="64" fill="#ffec99" />
        <rect x="1326" y="102" width="36" height="36" fill="#fff9db" />
      </g>

      {/* Layer 2: Multi-tier Parallax Clouds */}
      <g className="vx-cloud vx-cloud--slow" opacity="0.72">
        <rect x="610" y="88" width="110" height="22" fill="#ffffff" />
        <rect x="634" y="70" width="64" height="20" fill="#ffffff" />
        <rect x="582" y="106" width="164" height="16" fill="#e1f4ff" />
      </g>
      <g className="vx-cloud" opacity="0.92">
        <rect x="166" y="128" width="140" height="26" fill="#ffffff" />
        <rect x="196" y="104" width="84" height="26" fill="#ffffff" />
        <rect x="136" y="150" width="202" height="18" fill="#dff3ff" />
        <rect x="210" y="96" width="40" height="10" fill="#ffffff" />
      </g>
      <g className="vx-cloud vx-cloud--med" opacity="0.82">
        <rect x="1010" y="176" width="128" height="24" fill="#ffffff" />
        <rect x="1040" y="156" width="68" height="22" fill="#ffffff" />
        <rect x="984" y="196" width="184" height="16" fill="#dff3ff" />
      </g>

      {/* Layer 3: Far Hills with Stepped Isometric Shading */}
      <path
        d="M0 512 H140 V488 H320 V512 H480 V532 H670 V504 H850 V540 H1060 V514 H1230 V546 H1420 V520 H1600 V900 H0 Z"
        fill="#48935c"
      />
      {/* Top sunlit ledges & right shaded cliffs on far hills */}
      <rect x="140" y="488" width="180" height="12" fill="#6cc07e" />
      <rect x="304" y="488" width="16" height="44" fill="#357446" />
      <rect x="670" y="504" width="180" height="12" fill="#6cc07e" />
      <rect x="834" y="504" width="16" height="44" fill="#357446" />
      <rect x="1060" y="514" width="170" height="12" fill="#6cc07e" />
      <rect x="1214" y="514" width="16" height="42" fill="#357446" />

      {/* Layer 4: Mid Hills with Isometric Caps */}
      <path
        d="M0 624 H110 V596 H310 V622 H510 V648 H700 V616 H900 V640 H1120 V608 H1340 V648 H1600 V900 H0 Z"
        fill="#2f7a3c"
      />
      <rect x="110" y="596" width="200" height="12" fill="#5dbb3f" />
      <rect x="296" y="596" width="14" height="44" fill="#1e5728" />
      <rect x="700" y="616" width="200" height="12" fill="#5dbb3f" />
      <rect x="886" y="616" width="14" height="42" fill="#1e5728" />
      <rect x="1120" y="608" width="220" height="12" fill="#5dbb3f" />
      <rect x="1326" y="608" width="14" height="50" fill="#1e5728" />

      {/* Voxel Trees (mid & foreground) */}
      <VoxelTree x={135} y={518} scale={0.94} delay="0s" />
      <VoxelTree x={252} y={544} scale={0.72} delay="1.1s" />
      <VoxelTree x={1476} y={528} scale={0.98} delay="0.6s" />
      <VoxelTree x={1565} y={564} scale={0.7} delay="1.6s" />

      {/* Rotating Wind Turbines */}
      <Turbine x={560} baseY={744} towerH={330} delay="0s" />
      <Turbine x={800} baseY={776} towerH={296} scale={0.82} delay="-3.5s" />

      {/* Layer 5: Foreground Isometric Grass & Soil Platform */}
      <path
        d="M0 744 H170 V720 H440 V748 H680 V724 H930 V754 H1180 V728 H1420 V756 H1600 V900 H0 Z"
        fill="#1f5a2a"
      />
      {/* Top sunlit grass lip + sub-grass bevel + noise flecks */}
      <rect x="0" y="744" width="1600" height="14" fill="#5dbb3f" />
      <rect x="0" y="758" width="1600" height="10" fill="#7ed321" opacity="0.72" />
      <rect x="170" y="720" width="270" height="14" fill="#7ed321" />
      <rect x="424" y="720" width="16" height="42" fill="#16421f" />
      <rect x="680" y="724" width="250" height="14" fill="#7ed321" />
      <rect x="914" y="724" width="16" height="44" fill="#16421f" />

      {/* Isometric foreground stepped grass blocks */}
      <VoxelBlock x={18} y={718} w={76} h={34} d={14} top="#9be564" left="#5dbb3f" right="#3f8d2b" noise />
      <VoxelBlock x={1358} y={726} w={84} h={36} d={15} top="#9be564" left="#5dbb3f" right="#3f8d2b" noise />

      {/* Soil / Dirt Sub-layer with Pixel Texture */}
      <rect x="0" y="800" width="1600" height="100" fill="#462d17" />
      <g fill="#5c3a1e">
        <rect x="36" y="818" width="64" height="28" />
        <rect x="180" y="848" width="84" height="26" />
        <rect x="356" y="820" width="58" height="30" />
        <rect x="520" y="856" width="72" height="24" />
        <rect x="700" y="828" width="90" height="28" />
        <rect x="900" y="858" width="60" height="24" />
        <rect x="1244" y="822" width="76" height="30" />
        <rect x="1420" y="854" width="96" height="26" />
      </g>
      <g fill="#744b27" opacity="0.85">
        <rect x="68" y="844" width="32" height="18" />
        <rect x="398" y="850" width="42" height="20" />
        <rect x="760" y="858" width="46" height="18" />
        <rect x="1282" y="852" width="38" height="20" />
      </g>

      {/* Layer 6: Animated Waterfall + Shaded Stone Basin */}
      <g>
        {/* 3-face stone ledge */}
        <rect x="1014" y="538" width="256" height="14" fill="#9aa6b2" />
        <rect x="1014" y="552" width="256" height="16" fill="#6b7684" />
        <rect x="1014" y="538" width="256" height="30" fill="none" stroke="#424b56" strokeWidth="5" />

        {/* water column */}
        <rect x="1048" y="568" width="188" height="272" fill="url(#vx-water-grad)" />
        <rect x="1048" y="568" width="188" height="10" fill="#ffffff" opacity="0.85" />

        {/* animated flowing streaks */}
        <g className="vx-water-flow">
          <rect x="1066" y="560" width="18" height="72" fill="#e8faff" opacity="0.72" />
          <rect x="1116" y="596" width="12" height="84" fill="#ffffff" opacity="0.58" />
          <rect x="1168" y="548" width="22" height="68" fill="#e8faff" opacity="0.68" />
          <rect x="1090" y="692" width="14" height="76" fill="#ffffff" opacity="0.62" />
          <rect x="1148" y="720" width="18" height="80" fill="#e8faff" opacity="0.66" />
          <rect x="1202" y="652" width="12" height="72" fill="#ffffff" opacity="0.55" />
        </g>

        {/* splash pool & animated foam cubes */}
        <rect x="1010" y="840" width="238" height="52" fill="#5dc2ef" />
        <rect x="1026" y="836" width="206" height="12" fill="#e8faff" opacity="0.9" />
        <g className="vx-splash" fill="#ffffff">
          <rect x="1054" y="824" width="10" height="10" opacity="0.85" />
          <rect x="1118" y="818" width="12" height="12" opacity="0.9" />
          <rect x="1186" y="826" width="10" height="10" opacity="0.82" />
        </g>
      </g>

      {/* Layer 7: Blocky Explorer with Idle Bob */}
      <g transform="translate(438 606) scale(1.06)">
        <rect x="-8" y="118" width="92" height="12" fill="#0f3419" opacity="0.35" />
        <g className="vx-explorer-bob">
          {/* backpack */}
          <rect x="-20" y="26" width="24" height="56" fill="#8b5a2b" />
          <rect x="-20" y="26" width="24" height="56" fill="none" stroke="#5c3a1e" strokeWidth="3" />
          <rect x="-15" y="34" width="14" height="16" fill="#b07a45" />
          <rect x="-8" y="58" width="8" height="12" fill="#5c3a1e" />
          {/* legs */}
          <rect x="8" y="88" width="20" height="32" fill="#2b2118" />
          <rect x="38" y="88" width="20" height="32" fill="#2b2118" />
          <rect x="4" y="116" width="28" height="10" fill="#5c3a1e" />
          <rect x="34" y="116" width="28" height="10" fill="#5c3a1e" />
          {/* body */}
          <rect x="2" y="36" width="58" height="56" fill="#5dbb3f" />
          <rect x="2" y="36" width="58" height="56" fill="none" stroke="#2f7a3c" strokeWidth="3" />
          <rect x="22" y="44" width="16" height="16" fill="#7ed321" />
          <rect x="10" y="78" width="42" height="6" fill="#3f8d2b" />
          {/* arms */}
          <rect x="-10" y="40" width="12" height="46" fill="#e8b98a" />
          <rect x="-10" y="40" width="12" height="46" fill="none" stroke="#b8895f" strokeWidth="2" />
          <rect x="60" y="40" width="12" height="46" fill="#e8b98a" />
          <rect x="60" y="40" width="12" height="46" fill="none" stroke="#b8895f" strokeWidth="2" />
          {/* head */}
          <rect x="8" y="-12" width="46" height="46" fill="#e8b98a" />
          <rect x="8" y="-12" width="46" height="46" fill="none" stroke="#b8895f" strokeWidth="3" />
          <rect x="6" y="-18" width="50" height="16" fill="#5c3a1e" />
          <rect x="14" y="6" width="8" height="8" fill="#2b2118" />
          <rect x="40" y="6" width="8" height="8" fill="#2b2118" />
          <rect x="26" y="24" width="12" height="4" fill="#b8895f" />
        </g>
      </g>

      {/* Foreground Pixel Flowers */}
      <g>
        <rect x="300" y="786" width="4" height="14" fill="#2f7a3c" />
        <rect x="292" y="778" width="10" height="8" fill="#f5c518" />
        <rect x="332" y="796" width="4" height="12" fill="#2f7a3c" />
        <rect x="324" y="790" width="10" height="8" fill="#ffa8b8" />
        <rect x="952" y="792" width="4" height="14" fill="#2f7a3c" />
        <rect x="944" y="784" width="10" height="8" fill="#f5c518" />
      </g>

      {/* Floating Pollen / Firefly Particles */}
      <g>
        <rect x="220" y="450" width="7" height="7" fill="#fff7bf" className="vx-particle" />
        <rect x="520" y="510" width="6" height="6" fill="#d6f5a8" className="vx-particle vx-particle--d1" />
        <rect x="740" y="420" width="8" height="8" fill="#fff7bf" className="vx-particle vx-particle--d2" />
        <rect x="960" y="480" width="6" height="6" fill="#d6f5a8" className="vx-particle vx-particle--d3" />
        <rect x="1220" y="390" width="7" height="7" fill="#fff7bf" className="vx-particle vx-particle--d1" />
        <rect x="1390" y="560" width="6" height="6" fill="#fff7bf" className="vx-particle vx-particle--d2" />
      </g>

      {/* Subtle Vignette */}
      <rect width="1600" height="900" fill="url(#vx-vignette)" />
    </svg>
  )
}
