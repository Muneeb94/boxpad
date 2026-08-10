import { useLayoutEffect, useRef, useState } from 'react'
import { Icon, type IconName } from '@/components/icons'
import { cn } from '@/lib/cn'
import { FLIGHT_MS } from './sections'
import type { SectionPhase } from './useBootSequence'

const HEX_CLIP = 'polygon(25% 3%, 75% 3%, 100% 50%, 75% 97%, 25% 97%, 0% 50%)'

const FILL = {
  static: 'color-mix(in srgb, var(--color-hex-dark) 82%, transparent)',
  hover:
    'linear-gradient(155deg, color-mix(in srgb, var(--color-hex-lit) 55%, var(--color-hex-dark)), color-mix(in srgb, var(--color-splash-cyan) 22%, var(--color-hex-dark)))',
  lit: 'linear-gradient(155deg, var(--color-hex-lit), color-mix(in srgb, var(--color-splash-cyan) 45%, var(--color-hex-lit)))',
}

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
  const [hovered, setHovered] = useState(false)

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
  const lit = active || travelling
  const interactive = !travelling && !done

  const base = 'translate(-50%, -50%)'
  const transform = flight
    ? `translate(calc(-50% + ${flight.dx}px), calc(-50% + ${flight.dy}px)) scale(0.35)`
    : hovered && interactive
      ? `${base} scale(1.06)`
      : base

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn('absolute size-20', interactive ? 'cursor-pointer' : 'pointer-events-none')}
      style={{
        left: `${origin.x}%`,
        top: `${origin.y}%`,
        transform,
        opacity: done ? 0 : 1,
        transition: `transform ${FLIGHT_MS}ms cubic-bezier(0.65,0,0.35,1), opacity 320ms ease-out`,
      }}
      aria-hidden={!label}
      aria-label={label}
    >
      {(active || (hovered && interactive)) && (
        <div
          className="animate-outline absolute inset-0"
          style={{
            clipPath: HEX_CLIP,
            background: `linear-gradient(140deg, color-mix(in srgb, var(--color-splash-cyan) ${active ? 70 : 45}%, transparent), transparent 60%)`,
          }}
        />
      )}

      <div
        className={cn(
          'absolute inset-[3px] flex items-center justify-center transition-all duration-300',
          lit || (hovered && interactive) ? 'text-white' : 'text-white/35',
        )}
        style={{
          clipPath: HEX_CLIP,
          background: lit ? FILL.lit : hovered && interactive ? FILL.hover : FILL.static,
          boxShadow: lit
            ? '0 0 28px color-mix(in srgb, var(--color-splash-cyan) 45%, transparent)'
            : hovered && interactive
              ? '0 0 18px color-mix(in srgb, var(--color-splash-cyan) 22%, transparent)'
              : 'none',
        }}
      >
        <Icon name={icon} size={26} />
      </div>
    </div>
  )
}
