import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/cn'

export function Panel({ className, children, ...rest }: HTMLAttributes<HTMLElement>) {
  return (
    <section
      className={cn(
        'bg-surface rounded-panel flex flex-col overflow-hidden lg:min-h-0',
        className,
      )}
      {...rest}
    >
      {children}
    </section>
  )
}

export function PanelHeader({
  title,
  leading,
  trailing,
}: {
  title: ReactNode
  leading?: ReactNode
  trailing?: ReactNode
}) {
  return (
    <header className="border-line flex h-[52px] shrink-0 items-center gap-2.5 border-b px-4">
      {leading}
      <h2 className="text-ink flex-1 truncate text-[15px] font-bold">{title}</h2>
      {trailing}
    </header>
  )
}
