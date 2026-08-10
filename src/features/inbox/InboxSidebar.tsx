import { Icon } from '@/components/icons'
import { CollapsibleSection, ErrorState, Panel, Skeleton, SkeletonRows } from '@/components/ui'
import { cn } from '@/lib/cn'
import type { InboxSummary } from '@/types'

interface InboxSidebarProps {
  data: InboxSummary | null
  error?: string
  onRetry?: () => void
  className?: string
}

export function InboxSidebar({ data, error, onRetry, className }: InboxSidebarProps) {
  return (
    <Panel className={cn('w-full lg:w-60', className)} data-panel="inbox">
      <div className="px-4 py-4 lg:min-h-0 lg:flex-1 lg:overflow-y-auto">
        <h2 className="text-ink mb-4 text-base font-bold">Inbox</h2>

        <ul className="space-y-1">
          <NavRow icon="user" label="My Inbox" />
          <NavRow icon="users" label="All" count={data?.all} loading={!data && !error} />
          <NavRow
            icon="user"
            label="Unassigned"
            count={data?.unassigned}
            loading={!data && !error}
          />
        </ul>

        {error ? (
          <ErrorState message={error} onRetry={onRetry} />
        ) : (
          <>
            <div className="mt-5">
              <CollapsibleSection title="Teams" tone="sidebar">
                <ul className="space-y-1">
                  {data
                    ? data.teams.map((t) => (
                        <NavRow key={t.id} icon="campaigns" label={t.name} count={t.count} />
                      ))
                    : <SkeletonRows count={2}>{(i) => <SkeletonRow key={i} />}</SkeletonRows>}
                </ul>
              </CollapsibleSection>
            </div>

            <div className="mt-5">
              <CollapsibleSection title="Users" tone="sidebar">
                <ul className="space-y-1">
                  {data
                    ? data.users.map((u) => (
                        <NavRow key={u.id} icon="user" label={u.name} count={u.count || undefined} />
                      ))
                    : <SkeletonRows count={8}>{(i) => <SkeletonRow key={i} />}</SkeletonRows>}
                </ul>
              </CollapsibleSection>
            </div>

            <div className="mt-5">
              <CollapsibleSection title="Channels" tone="sidebar">
                <ul className="space-y-1">
                  {data
                    ? data.channels.map((c) => (
                        <li key={c.id}>
                          <button
                            type="button"
                            className="hover:bg-surface-muted flex w-full items-center gap-2.5 rounded-lg px-2 py-2 text-left transition-colors"
                          >
                            <span
                              className={cn(
                                'inline-flex size-5 items-center justify-center rounded-full text-white',
                                c.kind === 'whatsapp'
                                  ? 'bg-whatsapp'
                                  : 'bg-gradient-to-br from-[#f45e57] to-[#ba39a8]',
                              )}
                            >
                              <Icon name={c.kind === 'whatsapp' ? 'reply' : 'image'} size={11} />
                            </span>
                            <span className="text-ink-soft truncate text-sm font-medium">
                              {c.name}
                            </span>
                          </button>
                        </li>
                      ))
                    : <SkeletonRows count={2}>{(i) => <SkeletonRow key={i} />}</SkeletonRows>}
                </ul>
              </CollapsibleSection>
            </div>
          </>
        )}
      </div>
    </Panel>
  )
}

function NavRow({
  icon,
  label,
  count,
  loading,
}: {
  icon: 'user' | 'users' | 'campaigns'
  label: string
  count?: number
  loading?: boolean
}) {
  return (
    <li>
      <button
        type="button"
        className="hover:bg-surface-muted focus-visible:ring-brand flex w-full items-center gap-2.5 rounded-lg px-2 py-2 text-left transition-colors focus-visible:ring-2 focus-visible:outline-none"
      >
        <Icon name={icon} size={17} className="text-ink-soft shrink-0" />
        <span className="text-ink-soft flex-1 truncate text-sm font-medium">{label}</span>
        {loading ? (
          <Skeleton className="w-5" />
        ) : count !== undefined ? (
          <span className="text-ink-soft text-xs font-semibold tabular-nums">{count}</span>
        ) : null}
      </button>
    </li>
  )
}

function SkeletonRow() {
  return (
    <li className="px-2 py-2.5">
      <Skeleton className="w-full" />
    </li>
  )
}
