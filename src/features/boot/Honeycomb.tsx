import { useLayoutEffect, useRef, useState } from 'react'
import { Icon, type IconName } from '@/components/icons'
import { cn } from '@/lib/cn'
import { FLIGHT_MS } from './sections'
import type { SectionPhase } from './useBootSequence'

const HEX_CLIP = 'polygon(25% 3%, 75% 3%, 100% 50%, 75% 97%, 25% 97%, 0% 50%)'

interface HoneycombProps {
  icon: IconName
  origin: { x: number; y: number }
  sectionId?: string
  phase?: SectionPhase
  label?: string
}

export function Honeycomb({ icon, origin, sectionId, phase = 'idle', label }: HoneycombProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [flight, setFlight] = useState<{ dx: number; dy: number } | null>(null)

  useLayoutEffect(() => {
    if (phase !== 'flying' || !sectionId || !ref.current) return

    const targets = document.querySelectorAll(
      `[data-panel-tab="${sectionId}"], [data-panel="${sectionId}"]`,
    )
    let to: DOMRect | undefined
    for (const el of targets) {
      const rect = el.getBoundingClientRect()
      if (rect.width > 0 && rect.height > 0) {
        to = rect
        break
      }
    }
    if (!to) return

    const from = ref.current.getBoundingClientRect()
    setFlight({
      dx: to.left + Math.min(30, to.width / 2) - (from.left + from.width / 2),
      dy: to.top + Math.min(26, to.height / 2) - (from.top + from.height / 2),
    })
  }, [phase, sectionId])

  const active = phase === 'selected'
  const travelling = phase === 'flying'
  const done = phase === 'ready'

  return (
    <div
      ref={ref}
      className="pointer-events-none absolute size-20 -translate-x-1/2 -translate-y-1/2"
      style={{
        left: `${origin.x}%`,
        top: `${origin.y}%`,
        transform: flight
          ? `translate(calc(-50% + ${flight.dx}px), calc(-50% + ${flight.dy}px)) scale(0.35)`
          : undefined,
        opacity: done ? 0 : 1,
        transition: `transform ${FLIGHT_MS}ms cubic-bezier(0.65,0,0.35,1), opacity 320ms ease-out`,
      }}
      aria-hidden={!label}
      aria-label={label}
    >
      {active && (
        <div
          className="animate-outline absolute inset-0"
          style={{
            clipPath: HEX_CLIP,
            background:
              'linear-gradient(140deg, color-mix(in srgb, var(--color-splash-cyan) 70%, transparent), transparent 60%)',
          }}
        />
      )}

      <div
        className={cn(
          'absolute inset-[3px] flex items-center justify-center transition-all duration-500',
          active || travelling ? 'text-white' : 'text-white/35',
        )}
        style={{
          clipPath: HEX_CLIP,
          background:
            active || travelling
              ? 'linear-gradient(155deg, var(--color-hex-lit), color-mix(in srgb, var(--color-splash-cyan) 45%, var(--color-hex-lit)))'
              : 'color-mix(in srgb, var(--color-hex-dark) 82%, transparent)',
          boxShadow:
            active || travelling
              ? '0 0 28px color-mix(in srgb, var(--color-splash-cyan) 45%, transparent)'
              : 'none',
        }}
      >
        <Icon name={icon} size={26} />
      </div>
    </div>
  )
}
