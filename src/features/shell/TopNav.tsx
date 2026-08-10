import { useState } from 'react'
import { Icon, type IconName } from '@/components/icons'
import { Avatar } from '@/components/ui'
import { cn } from '@/lib/cn'

const TABS: { id: string; label: string; icon: IconName }[] = [
  { id: 'inbox', label: 'Inbox', icon: 'inbox' },
  { id: 'contacts', label: 'Contacts', icon: 'contacts' },
  { id: 'ai', label: 'AI Employees', icon: 'sparkles' },
  { id: 'workflows', label: 'Workflows', icon: 'workflows' },
  { id: 'campaigns', label: 'Campaigns', icon: 'campaigns' },
]

export function TopNav({ user = 'Michael Johnson' }: { user?: string }) {
  const [active, setActive] = useState('inbox')

  return (
    <header className="bg-surface rounded-panel flex h-14 shrink-0 items-center gap-1 px-3 sm:gap-2 sm:px-4">
      <span className="text-brand mr-1 shrink-0 text-lg font-extrabold tracking-tight sm:mr-3">
        BOX<span className="text-ink">pad</span>
      </span>

      <nav aria-label="Primary" className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActive(tab.id)}
            aria-current={active === tab.id ? 'page' : undefined}
            className={cn(
              'flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold transition-colors',
              'focus-visible:ring-brand focus-visible:ring-2 focus-visible:outline-none',
              active === tab.id
                ? 'bg-surface-muted text-ink'
                : 'text-ink-soft hover:bg-surface-muted/70',
            )}
          >
            <Icon name={tab.icon} size={17} />
            <span className="hidden lg:inline">{tab.label}</span>
          </button>
        ))}
      </nav>

      <button
        type="button"
        aria-label="Settings"
        className="text-ink hover:bg-surface-muted focus-visible:ring-brand inline-flex size-9 shrink-0 items-center justify-center rounded-lg transition-colors focus-visible:ring-2 focus-visible:outline-none"
      >
        <Icon name="settings" size={19} />
      </button>

      <div className="ml-1 flex shrink-0 items-center gap-2">
        <Avatar name={user} />
        <span className="text-ink hidden text-sm font-semibold sm:inline">{user}</span>
      </div>
    </header>
  )
}
