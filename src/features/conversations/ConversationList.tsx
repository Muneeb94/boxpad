import { useMemo, useState } from 'react'
import { Icon } from '@/components/icons'
import {
  Avatar,
  ErrorState,
  IconButton,
  Panel,
  PanelHeader,
  Skeleton,
  SkeletonRows,
} from '@/components/ui'
import { cn } from '@/lib/cn'
import type { Conversation } from '@/types'

interface ConversationListProps {
  data: Conversation[] | null
  selectedId: number | null
  onSelect: (id: number) => void
  owner: string
  error?: string
  onRetry?: () => void
  className?: string
}

export function ConversationList({
  data,
  selectedId,
  onSelect,
  owner,
  error,
  onRetry,
  className,
}: ConversationListProps) {
  const [query, setQuery] = useState('')

  const visible = useMemo(() => {
    if (!data) return null
    const q = query.trim().toLowerCase()
    if (!q) return data
    return data.filter(
      (c) => c.name.toLowerCase().includes(q) || c.preview.toLowerCase().includes(q),
    )
  }, [data, query])

  return (
    <Panel
      className={cn('w-full lg:w-[340px] xl:w-[380px]', className)}
      data-panel="conversations"
    >
      <PanelHeader
        title={owner}
        leading={<Icon name="panel" size={19} className="text-ink shrink-0" />}
        trailing={<IconButton name="compose" label="New conversation" />}
      />

      <div className="border-line flex items-center gap-2 border-b px-4 py-2.5">
        <Icon name="search" size={17} className="text-ink shrink-0" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search Chat"
          aria-label="Search chat"
          className="placeholder:text-placeholder text-ink min-w-0 flex-1 bg-transparent text-sm outline-none"
        />
        <IconButton name="sliders" label="Filters" size={17} />
      </div>

      <div className="border-line text-ink-soft flex items-center justify-between border-b px-4 py-2.5 text-sm font-semibold">
        <FilterPill label="Open" />
        <FilterPill label="Newest" />
      </div>

      <div className="p-2 lg:min-h-0 lg:flex-1 lg:overflow-y-auto">
        {error ? (
          <ErrorState message={error} onRetry={onRetry} />
        ) : !visible ? (
          <SkeletonRows count={9}>{(i) => <ConversationSkeleton key={i} />}</SkeletonRows>
        ) : visible.length === 0 ? (
          <p className="text-muted px-4 py-10 text-center text-sm">
            No conversations match “{query}”.
          </p>
        ) : (
          <ul className="space-y-1">
            {visible.map((c, i) => (
              <li key={c.id} className="animate-rise" style={{ animationDelay: `${i * 35}ms` }}>
                <ConversationCard
                  conversation={c}
                  selected={c.id === selectedId}
                  onSelect={() => onSelect(c.id)}
                />
              </li>
            ))}
          </ul>
        )}
      </div>
    </Panel>
  )
}

function ConversationCard({
  conversation,
  selected,
  onSelect,
}: {
  conversation: Conversation
  selected: boolean
  onSelect: () => void
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-current={selected ? 'true' : undefined}
      className={cn(
        'flex w-full items-start gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors',
        'focus-visible:ring-brand focus-visible:ring-2 focus-visible:outline-none',
        selected ? 'border-line-strong bg-surface' : 'hover:bg-surface-muted/60 border-transparent',
      )}
    >
      <Avatar name={conversation.name} />
      <span className="min-w-0 flex-1">
        <span className="flex items-baseline gap-2">
          <span className="text-ink flex-1 truncate text-sm font-bold">{conversation.name}</span>
          <span className="text-muted shrink-0 text-xs tabular-nums">
            {conversation.timestamp}
          </span>
        </span>
        <span className="text-muted mt-0.5 block truncate text-sm">{conversation.preview}</span>
      </span>
    </button>
  )
}

function ConversationSkeleton() {
  return (
    <div className="border-line mb-1 flex items-start gap-3 rounded-lg border px-3 py-3">
      <Skeleton variant="circle" className="size-9" />
      <div className="flex-1 space-y-2 pt-1">
        <div className="flex items-center gap-2">
          <Skeleton className="w-24" />
          <Skeleton className="ml-auto w-8" />
        </div>
        <Skeleton className="w-full" />
      </div>
    </div>
  )
}

function FilterPill({ label }: { label: string }) {
  return (
    <button
      type="button"
      className="hover:bg-surface-muted focus-visible:ring-brand inline-flex items-center gap-1.5 rounded-lg px-2 py-1 transition-colors focus-visible:ring-2 focus-visible:outline-none"
    >
      {label}
      <Icon name="chevron" size={15} className="text-ink" />
    </button>
  )
}
