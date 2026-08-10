const FADE_MASK =
  'linear-gradient(to bottom, #000 0%, #000 58%, rgba(0,0,0,0.72) 70%, rgba(0,0,0,0.28) 84%, transparent 96%)'

export function SplashBackdrop() {
  return (
    <div
      className="absolute inset-0 overflow-hidden"
      style={{ maskImage: FADE_MASK, WebkitMaskImage: FADE_MASK }}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(120% 96% at 76% 58%, var(--color-splash-cyan) 0%, var(--color-splash-ocean) 24%, var(--color-splash-deep) 54%, var(--color-splash-navy) 76%, var(--color-splash) 100%)',
        }}
      />

      <div className="absolute left-1/2 aspect-square w-[130vmax] -translate-x-1/2 -translate-y-1/2 [top:25%]">
        <StreakRing className="animate-orbit absolute inset-0" opacity={0.28} />
        <StreakRing
          className="animate-orbit absolute inset-[22%]"
          opacity={0.18}
          style={{ animationDirection: 'reverse', animationDuration: '24s' }}
        />
      </div>
    </div>
  )
}

function StreakRing({
  opacity,
  className,
  style,
}: {
  opacity: number
  className?: string
  style?: React.CSSProperties
}) {
  return (
    <div
      className={className}
      style={{
        opacity,
        borderRadius: '50%',
        background:
          'conic-gradient(from 20deg, transparent 0deg, color-mix(in srgb, var(--color-splash-cyan) 55%, transparent) 14deg, transparent 34deg, transparent 150deg, color-mix(in srgb, #ffffff 40%, transparent) 168deg, transparent 188deg, transparent 296deg, color-mix(in srgb, var(--color-splash-cyan) 35%, transparent) 316deg, transparent 336deg)',
        mask: 'radial-gradient(circle, transparent 64%, #000 74%, #000 86%, transparent 97%)',
        WebkitMask: 'radial-gradient(circle, transparent 64%, #000 74%, #000 86%, transparent 97%)',
        filter: 'blur(2px)',
        ...style,
      }}
    />
  )
}
