export function GlowRing({ size = 'min(25vh, 22vw)' }: { size?: string }) {
  return (
    <div
      className="relative mix-blend-screen"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 rounded-full blur-2xl"
        style={{
          background:
            'radial-gradient(circle, color-mix(in srgb, var(--color-splash-cyan) 30%, transparent) 0%, transparent 62%)',
        }}
      />

      <div
        className="animate-orbit absolute inset-0 rounded-full"
        style={{
          background:
            'conic-gradient(from 0deg, transparent 0deg, color-mix(in srgb, var(--color-splash-cyan) 85%, transparent) 55deg, #ffffff 90deg, color-mix(in srgb, var(--color-splash-ocean) 80%, transparent) 150deg, transparent 260deg)',
          mask: 'radial-gradient(circle, transparent 61%, #000 63%, #000 76%, transparent 79%)',
          WebkitMask:
            'radial-gradient(circle, transparent 61%, #000 63%, #000 76%, transparent 79%)',
        }}
      />

      <div
        className="absolute inset-0 rounded-full"
        style={{
          mask: 'radial-gradient(circle, transparent 61%, #000 63%, #000 76%, transparent 79%)',
          WebkitMask:
            'radial-gradient(circle, transparent 61%, #000 63%, #000 76%, transparent 79%)',
          background:
            'radial-gradient(circle, transparent 60%, color-mix(in srgb, var(--color-splash-ocean) 55%, transparent) 70%)',
        }}
      />
    </div>
  )
}
