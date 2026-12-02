import type { ReactNode } from 'react'
import type { DashboardState } from '../../types/dashboard'
import { HeroVoxelScene } from '../../assets/voxel/HeroVoxelScene'

interface HeroStageProps {
  state: DashboardState
  isPreview?: boolean
  children?: ReactNode
}

export function HeroStage({ state, isPreview = false, children }: HeroStageProps) {
  const title = (state.event_title || 'SUSTAIN-IQ').trim() || 'SUSTAIN-IQ'

  return (
    <section
      id="hero"
      aria-label="Sustain IQ hero"
      className="vx-hero relative flex h-full min-h-0 w-full flex-1 scroll-mt-4 overflow-hidden"
    >
      {/* Layered voxel landscape backdrop (placeholder artwork — swap-ready). */}
      <HeroVoxelScene className="inset-0 h-full w-full" />

      <div
        className={`relative z-10 flex h-full w-full flex-col gap-3 p-4 sm:p-5 lg:flex-row lg:items-center lg:gap-6 lg:p-7 ${
          isPreview ? 'gap-2 p-2.5 lg:gap-3 lg:p-3' : ''
        }`}
      >
        <div className="flex min-w-0 flex-1 flex-col items-start gap-2 sm:gap-2.5">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h1
              className={`vx-title-3d ${
                isPreview ? 'text-[0.9rem] leading-tight sm:text-[1.1rem]' : 'text-[clamp(1.6rem,3.4vw,3.4rem)]'
              }`}
            >
              <span className="vx-title-3d__depth" aria-hidden="true">
                {title}
              </span>
              <span className="vx-title-3d__face">{title}</span>
            </h1>
            <span
              className={`vx-year-3d ${
                isPreview ? 'text-[0.8rem]' : 'text-[clamp(1.3rem,2.6vw,2.4rem)]'
              }`}
              aria-hidden="true"
            >
              <span className="vx-year-3d__depth">2026</span>
              <span className="vx-year-3d__face">2026</span>
            </span>
          </div>

          <div
            className={`vx-ribbon ${
              isPreview ? 'border-2! px-2! py-1! text-[0.3rem]!' : ''
            }`}
          >
            24-HOUR INNOVATION HACKATHON
          </div>

          <div
            className={`vx-tagline ${
              isPreview ? 'border-2! px-2! py-1! text-[0.26rem]!' : ''
            }`}
          >
            IDEATE • BUILD • CRAFT A SUSTAINABLE FUTURE
          </div>

          {state.event_subtitle && !isPreview && (
            <p className="max-w-md text-[11px] font-bold leading-snug text-[#1f4a26]/80 sm:text-xs">
              {state.event_subtitle}
            </p>
          )}
        </div>

        <div className={`w-full shrink-0 lg:w-[43%] ${isPreview ? 'w-[42%]' : ''}`}>
          <div className="vx-wood vx-wood--flush p-1.5 sm:p-2">
            <div
              className={`relative overflow-hidden rounded-[10px] border-[3px] border-[#5c3a1e] bg-[#e8d09a] ${
                isPreview ? 'h-[74px]' : 'h-[150px] sm:h-[210px] lg:h-[clamp(180px,28vh,310px)]'
              }`}
            >
              {children ?? (
                <div className="flex h-full w-full items-center justify-center bg-[#f3e0b6] p-3 text-center font-pixel text-[0.4rem] leading-relaxed text-[#7a5230]">
                  LIVE SHOWCASE
                </div>
              )}
            </div>
          </div>
          {!isPreview && (
            <p className="mt-1.5 text-center font-pixel text-[0.4rem] tracking-[0.2em] text-[#123a1c]/70">
              LIVE SHOWCASE
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
