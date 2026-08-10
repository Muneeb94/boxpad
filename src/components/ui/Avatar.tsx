import { cn } from '@/lib/cn'

const RAMP = ['bg-av-purple', 'bg-av-yellow', 'bg-av-coral', 'bg-av-blue'] as const

function swatch(name: string): string {
  let hash = 0
  for (let i = 0; i < name.length; i++) hash = (hash * 31 + name.charCodeAt(i)) >>> 0
  return RAMP[hash % RAMP.length]
}

interface AvatarProps {
  name: string
  size?: 'sm' | 'md'
  className?: string
}

export function Avatar({ name, size = 'md', className }: AvatarProps) {
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-full font-semibold text-white uppercase select-none',
        size === 'sm' ? 'size-6 text-[10px]' : 'size-9 text-sm',
        swatch(name),
        className,
      )}
      aria-hidden="true"
    >
      {name.charAt(0)}
    </span>
  )
}
