import ringGif from '@/assets/home.gif'

export function GlowRing({ size = 'min(34vh, 30vw)' }: { size?: string }) {
  return (
    <img
      src={ringGif}
      alt=""
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 -translate-x-1/2 -translate-y-1/2 mix-blend-screen select-none"
      style={{ top: '25%', height: size, width: 'auto' }}
    />
  )
}
