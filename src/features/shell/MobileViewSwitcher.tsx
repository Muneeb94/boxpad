import { Icon, type IconName } from '@/components/icons'
import { cn } from '@/lib/cn'
import type { SectionId } from '@/features/boot/sections'

const VIEWS: { id: SectionId; label: string; icon: IconName }[] = [
  { id: 'inbox', label: 'Inbox', icon: 'inbox' },
  { id: 'conversations', label: 'Chats', icon: 'contacts' },
  { id: 'thread', label: 'Chat', icon: 'reply' },
  { id: 'details', label: 'Details', icon: 'panel' },
]

export function MobileViewSwitcher({
  value,
  onChange,
}: {
  value: SectionId
  onChange: (id: SectionId) => void
}) {
  return (
    <div
      role="tablist"
      aria-label="Dashboard section"
      className="bg-surface rounded-panel flex shrink-0 gap-1 p-1 lg:hidden"
    >
      {VIEWS.map((v) => (
        <button
          key={v.id}
          type="button"
          role="tab"
          aria-selected={value === v.id}
          data-panel-tab={v.id}
          onClick={() => onChange(v.id)}
          className={cn(
            'flex flex-1 items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-sm font-semibold transition-colors',
            'focus-visible:ring-brand focus-visible:ring-2 focus-visible:outline-none',
            value === v.id ? 'bg-surface-muted text-ink' : 'text-muted',
          )}
        >
          <Icon name={v.icon} size={16} />
          <span className="hidden sm:inline">{v.label}</span>
        </button>
      ))}
    </div>
  )
}
