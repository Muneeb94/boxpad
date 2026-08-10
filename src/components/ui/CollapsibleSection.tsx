import { useId, useState, type ReactNode } from 'react'
import { Icon } from '@/components/icons'
import { cn } from '@/lib/cn'

interface CollapsibleSectionProps {
  title: string
  children: ReactNode
  defaultOpen?: boolean
  tone?: 'panel' | 'sidebar'
}

export function CollapsibleSection({
  title,
  children,
  defaultOpen = true,
  tone = 'panel',
}: CollapsibleSectionProps) {
  const [open, setOpen] = useState(defaultOpen)
  const id = useId()

  return (
    <div className={cn(tone === 'panel' && 'border-line border-b px-4 py-3.5')}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={id}
        className={cn(
          'flex w-full items-center justify-between rounded transition-colors',
          'focus-visible:ring-brand focus-visible:ring-2 focus-visible:outline-none',
          tone === 'panel' ? 'text-ink text-sm font-bold' : 'text-ink-soft text-sm font-semibold',
        )}
      >
        {title}
        <Icon
          name="chevron"
          size={16}
          className={cn('text-muted transition-transform', open && 'rotate-180')}
        />
      </button>

      {open && (
        <div id={id} className="animate-rise pt-3">
          {children}
        </div>
      )}
    </div>
  )
}
