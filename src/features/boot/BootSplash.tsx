import { cn } from '@/lib/cn'
import { GlowRing } from './GlowRing'
import { Honeycomb } from './Honeycomb'
import { SplashBackdrop } from './SplashBackdrop'
import { DECOR_HONEYCOMBS, HONEYCOMBS, type SectionId } from './sections'
import type { SectionPhase } from './useBootSequence'

interface BootSplashProps {
  phases: Record<SectionId, SectionPhase>
  complete: boolean
}

export function BootSplash({ phases, complete }: BootSplashProps) {
  return (
    <div
      className={cn(
        'fixed inset-0 z-50 transition-opacity duration-700',
        complete ? 'pointer-events-none opacity-0' : 'opacity-100',
      )}
      role="status"
      aria-live="polite"
      aria-label="Extracting information"
    >
      <SplashBackdrop />

      <div className="rounded-frame pointer-events-none absolute inset-2 border border-white/10 sm:inset-3" />

      <div
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ top: '25%' }}
      >
        <GlowRing />
      </div>

      <div
        className="pointer-events-none absolute inset-x-0 px-6 text-center"
        style={{ top: '41%' }}
      >
        <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
          Extracting Information...
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm text-white/80 sm:text-base lg:text-lg">
          We are extracting information from the above honey combs to your system
        </p>
      </div>

      {HONEYCOMBS.map((h) => (
        <Honeycomb
          key={h.id}
          icon={h.icon}
          origin={h.origin}
          sectionId={h.id}
          phase={phases[h.id]}
          label={h.label}
        />
      ))}

      {DECOR_HONEYCOMBS.map((h, i) => (
        <Honeycomb key={`decor-${i}`} icon={h.icon} origin={h.origin} />
      ))}
    </div>
  )
}
