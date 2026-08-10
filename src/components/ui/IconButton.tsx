import type { ButtonHTMLAttributes } from 'react'
import { Icon, type IconName } from '@/components/icons'
import { cn } from '@/lib/cn'

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  name: IconName
  label: string
  size?: number
  tone?: 'ghost' | 'muted' | 'solid'
}

export function IconButton({
  name,
  label,
  size = 18,
  tone = 'ghost',
  className,
  ...rest
}: IconButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={cn(
        'inline-flex size-8 items-center justify-center rounded-lg transition-colors',
        'focus-visible:ring-brand focus-visible:ring-2 focus-visible:outline-none',
        tone === 'ghost' && 'text-ink hover:bg-surface-muted',
        tone === 'muted' && 'bg-surface-muted text-ink hover:bg-line-strong',
        tone === 'solid' && 'bg-ink text-white',
        className,
      )}
      {...rest}
    >
      <Icon name={name} size={size} />
    </button>
  )
}
