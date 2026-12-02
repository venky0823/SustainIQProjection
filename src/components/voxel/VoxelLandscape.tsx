/**
 * Inline pixel-art landscape used as the hero backdrop.
 *
 * Layers: sky → clouds → far hills → wind turbines → foreground → waterfall →
 * blocky character. Turbines and clouds are animated in CSS (voxel.css) and
 * respect `prefers-reduced-motion`.
 */

interface TreeProps {
  x: number
  y: number
  scale?: number
}

function Tree({ x, y, scale = 1 }: TreeProps) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x="-9" y="44" width="18" height="46" fill="#5c3a1e" />
      <rect x="-9" y="44" width="18" height="46" fill="none" stroke="#3f2812" strokeWidth="3" />
      <rect x="-46" y="6" width="92" height="46" fill="#2f7a3c" />
      <rect x="-32" y="-18" width="64" height="30" fill="#3f8d2b" />
      <rect x="-18" y="-38" width="36" height="24" fill="#5dbb3f" />
      <rect x="-40" y="10" width="20" height="14" fill="#5dbb3f" opacity=".8" />
      <rect x="10" y="16" width="22" height="14" fill="#1f5a2a" opacity=".55" />
      <rect x="-8" y="-2" width="16" height="12" fill="#7ed321" opacity=".7" />
    </g>
  )
}

function Turbine({ x, baseY, towerH, scale = 1 }: { x: number; baseY: number; towerH: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${baseY}) scale(${scale}) translate(0 ${-towerH})`}>
      {/* tower */}
      <rect x="-10" y="0" width="20" height={towerH} fill="#e7edf3" />
      <rect x="-10" y="0" width="20" height={towerH} fill="none" stroke="#9aa6b2" strokeWidth="4" />
      <rect x="-16" y={towerH - 16} width="32" height="16" fill="#6b7684" />
      <rect x="-16" y={towerH - 16} width="32" height="16" fill="none" stroke="#4c5662" strokeWidth="3" />
      {/* rotor */}
      <g className="vx-turbine">
        <circle r="118" fill="none" />
        <rect x="-5" y="-116" width="10" height="112" fill="#f5f7fa" stroke="#9aa6b2" strokeWidth="3" />
        <rect x="-5" y="-116" width="10" height="112" fill="#f5f7fa" stroke="#9aa6b2" strokeWidth="3" transform="rotate(120)" />
        <rect x="-5" y="-116" width="10" height="112" fill="#f5f7fa" stroke="#9aa6b2" strokeWidth="3" transform="rotate(240)" />
        <rect x="-16" y="-16" width="32" height="32" fill="#f5f7fa" stroke="#9aa6b2" strokeWidth="4" />
        <rect x="-7" y="-7" width="14" height="14" fill="#f5c518" />
      </g>
    </g>
  )
}

export function VoxelLandscape({ className = '' }: { className?: string }) {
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
        <linearGradient id="vx-sky" x1="0" y1="0" x2="0" y2="900" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7fcdf0" />
          <stop offset="52%" stopColor="#bfe9ff" />
          <stop offset="100%" stopColor="#e8f7d8" />
        </linearGradient>
        <linearGradient id="vx-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#bfe9ff" />
          <stop offset="45%" stopColor="#6cc4ee" />
          <stop offset="100%" stopColor="#3f9ac4" />
        </linearGradient>
      </defs>

      <rect width="1600" height="900" fill="url(#vx-sky)" />

      {/* blocky sun */}
      <g opacity="0.85">
        <rect x="1288" y="64" width="112" height="112" fill="#ffd84d" />
        <rect x="1308" y="84" width="72" height="72" fill="#ffe98a" />
        <rect x="1324" y="100" width="40" height="40" fill="#fff6c9" />
        <rect x="1320" y="24" width="16" height="24" fill="#ffe98a" />
        <rect x="1256" y="96" width="24" height="16" fill="#ffe98a" />
        <rect x="1408" y="96" width="24" height="16" fill="#ffe98a" />
      </g>

      {/* clouds */}
      <g className="vx-cloud" opacity="0.92">
        <rect x="170" y="132" width="132" height="28" fill="#ffffff" />
        <rect x="196" y="110" width="82" height="24" fill="#ffffff" />
        <rect x="136" y="154" width="196" height="20" fill="#ffffff" />
        <rect x="210" y="102" width="34" height="10" fill="#f4fbff" />
      </g>
      <g className="vx-cloud vx-cloud--slow" opacity="0.8">
        <rect x="620" y="96" width="96" height="22" fill="#ffffff" />
        <rect x="640" y="78" width="58" height="20" fill="#ffffff" />
        <rect x="594" y="112" width="148" height="16" fill="#ffffff" />
      </g>
      <g className="vx-cloud" opacity="0.75">
        <rect x="1040" y="188" width="118" height="24" fill="#ffffff" />
        <rect x="1066" y="168" width="66" height="22" fill="#ffffff" />
        <rect x="1010" y="206" width="176" height="16" fill="#ffffff" />
      </g>

      {/* far hills */}
      <path
        d="M0 512 H120 160 200 V492 H300 352 V512 H430 500 V532 H600 690 V508 H790 850 V540 H960 1060 V520 H1160 1230 V548 H1340 1420 V526 H1520 1600 V900 H0 Z"
        fill="#4c9a4f"
      />
      <path d="M120 512 H200 V492 H300 V512 H160 Z" fill="#5aa95b" />
      <path d="M960 540 H1060 V520 H1160 V540 Z" fill="#5aa95b" />

      {/* mid hills */}
      <path
        d="M0 624 H90 140 V600 H240 320 V622 H420 520 V648 H620 700 V618 H800 900 V640 H1010 1120 V610 H1240 1340 V650 H1460 1600 V900 H0 Z"
        fill="#2f7a3c"
      />
      <rect x="0" y="624" width="1600" height="10" fill="#5dbb3f" opacity=".65" />

      <Tree x={140} y={520} scale={0.95} />
      <Tree x={250} y={540} scale={0.72} />
      <Tree x={1480} y={528} scale={1} />
      <Tree x={1570} y={560} scale={0.72} />

      <Turbine x={560} baseY={744} towerH={330} />
      <Turbine x={800} baseY={776} towerH={296} scale={0.82} />

      {/* foreground */}
      <path
        d="M0 744 H120 210 V722 H330 460 V750 H600 690 V726 H820 930 V756 H1060 1180 V730 H1320 1420 V758 H1540 1600 V900 H0 Z"
        fill="#1f5a2a"
      />
      <rect x="0" y="744" width="1600" height="14" fill="#5dbb3f" />
      <rect x="0" y="758" width="1600" height="12" fill="#7ed321" opacity=".7" />
      <rect x="0" y="800" width="1600" height="100" fill="#3f2a17" />
      <g fill="#5c3a1e">
        <rect x="40" y="820" width="60" height="28" />
        <rect x="180" y="850" width="84" height="26" />
        <rect x="360" y="822" width="54" height="30" />
        <rect x="520" y="858" width="70" height="24" />
        <rect x="700" y="830" width="88" height="28" />
        <rect x="900" y="860" width="60" height="24" />
        <rect x="1240" y="824" width="76" height="30" />
        <rect x="1420" y="856" width="96" height="26" />
      </g>
      <g fill="#6e4a28">
        <rect x="70" y="846" width="34" height="20" />
        <rect x="400" y="852" width="42" height="22" />
        <rect x="760" y="860" width="46" height="20" />
        <rect x="1280" y="854" width="40" height="22" />
      </g>

      {/* waterfall */}
      <g>
        <rect x="1016" y="540" width="252" height="28" fill="#6b7684" />
        <rect x="1016" y="540" width="252" height="28" fill="none" stroke="#4c5662" strokeWidth="6" />
        <rect x="1048" y="568" width="188" height="272" fill="url(#vx-water)" />
        <rect x="1066" y="568" width="20" height="272" fill="#e8faff" opacity=".7" />
        <rect x="1120" y="568" width="12" height="272" fill="#e8faff" opacity=".5" />
        <rect x="1176" y="568" width="26" height="272" fill="#3f9ac4" opacity=".45" />
        <rect x="1048" y="568" width="188" height="10" fill="#ffffff" opacity=".8" />
        <g fill="#ffffff" opacity=".85">
          <rect x="1088" y="620" width="10" height="10" />
          <rect x="1104" y="664" width="8" height="8" />
          <rect x="1150" y="700" width="10" height="10" />
          <rect x="1096" y="744" width="8" height="8" />
          <rect x="1160" y="780" width="8" height="8" />
          <rect x="1124" y="812" width="10" height="10" />
        </g>
        <rect x="1010" y="840" width="236" height="50" fill="#6cc4ee" />
        <rect x="1026" y="836" width="204" height="12" fill="#e8faff" opacity=".85" />
        <rect x="1060" y="860" width="140" height="10" fill="#3f9ac4" opacity=".5" />
      </g>

      {/* blocky explorer with backpack */}
      <g transform="translate(438 606) scale(1.05)">
        <rect x="-8" y="118" width="92" height="12" fill="#0f3419" opacity=".35" />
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

      {/* flowers */}
      <g>
        <rect x="300" y="786" width="4" height="14" fill="#2f7a3c" />
        <rect x="292" y="778" width="10" height="8" fill="#f5c518" />
        <rect x="332" y="796" width="4" height="12" fill="#2f7a3c" />
        <rect x="324" y="790" width="10" height="8" fill="#ffa8b8" />
        <rect x="952" y="792" width="4" height="14" fill="#2f7a3c" />
        <rect x="944" y="784" width="10" height="8" fill="#f5c518" />
      </g>
    </svg>
  )
}
