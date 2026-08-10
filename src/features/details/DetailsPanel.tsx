import { Icon } from '@/components/icons'
import {
  Chip,
  CollapsibleSection,
  ErrorState,
  IconButton,
  Panel,
  PanelHeader,
  Skeleton,
  SkeletonRows,
} from '@/components/ui'
import { cn } from '@/lib/cn'
import type { ThreadDetails } from '@/types'

interface DetailsPanelProps {
  data: ThreadDetails | null
  error?: string
  onRetry?: () => void
  className?: string
}

export function DetailsPanel({ data, error, onRetry, className }: DetailsPanelProps) {
  return (
    <Panel className={cn('w-full lg:w-[300px] xl:w-[330px]', className)} data-panel="details">
      <PanelHeader
        title="Details"
        trailing={<IconButton name="panel" label="Collapse details" />}
      />

      <div className="lg:min-h-0 lg:flex-1 lg:overflow-y-auto">
        {error ? (
          <ErrorState message={error} onRetry={onRetry} />
        ) : !data ? (
          <DetailsSkeleton />
        ) : (
          <>
            <CollapsibleSection title="Chat Data">
              <dl className="space-y-3">
                <PersonRow label="Assignee" value={data.assignee} />
                <PersonRow label="Team" value={data.team} />
              </dl>
            </CollapsibleSection>

            <CollapsibleSection title="Contact Data">
              <dl className="space-y-3">
                <FieldRow label="First Name" value={data.contact.firstName} />
                <FieldRow label="Last Name" value={data.contact.lastName} />
                <FieldRow label="Phone number" value={data.contact.phone} />
                <FieldRow label="Email" value={data.contact.email} />
              </dl>
              <button
                type="button"
                className="text-ink focus-visible:ring-brand mt-4 text-sm font-bold focus-visible:ring-2 focus-visible:outline-none"
              >
                See all
              </button>
            </CollapsibleSection>

            <CollapsibleSection title="Contact Labels">
              <div className="flex flex-wrap items-center gap-2">
                {data.contact.labels.map((l) => (
                  <Chip key={l} label={l} />
                ))}
                <button
                  type="button"
                  aria-label="Add label"
                  className="border-brand text-brand hover:bg-brand-soft focus-visible:ring-brand inline-flex size-6 items-center justify-center rounded-full border transition-colors focus-visible:ring-2 focus-visible:outline-none"
                >
                  <Icon name="plus" size={14} />
                </button>
              </div>
            </CollapsibleSection>

            <CollapsibleSection title="Notes">
              <div className="space-y-2">
                <input
                  placeholder="Add a note"
                  aria-label="Add a note"
                  className="bg-note/55 placeholder:text-ink/55 text-ink w-full rounded-lg px-3 py-2.5 text-sm outline-none"
                />
                {data.notes.map((n) => (
                  <p key={n} className="bg-note text-ink rounded-lg px-3 py-2.5 text-sm">
                    {n}
                  </p>
                ))}
              </div>
            </CollapsibleSection>

            <CollapsibleSection title="Other Chats">
              <ul className="space-y-2">
                {data.otherChats.map((c) => (
                  <li key={c.id} className="flex items-center gap-2.5">
                    <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#f45e57] to-[#ba39a8] text-white">
                      <Icon name="image" size={12} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="text-ink block truncate text-sm font-semibold">
                        {c.name}
                      </span>
                      <span className="text-muted block truncate text-xs">{c.preview}</span>
                    </span>
                    <span className="text-muted shrink-0 text-[11px]">{c.date}</span>
                  </li>
                ))}
              </ul>
            </CollapsibleSection>
          </>
        )}
      </div>
    </Panel>
  )
}

function FieldRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <dt className="text-label shrink-0 text-sm">{label}</dt>
      <dd className="text-ink truncate text-sm font-semibold">{value}</dd>
    </div>
  )
}

function PersonRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <dt className="text-label shrink-0 text-sm">{label}</dt>
      <dd className="text-ink flex min-w-0 items-center gap-1.5 text-sm font-semibold">
        <Icon name="user" size={15} className="shrink-0" />
        <span className="truncate">{value}</span>
      </dd>
    </div>
  )
}

function DetailsSkeleton() {
  return (
    <div className="space-y-6 px-4 py-4">
      <SkeletonRows count={2}>
        {(s) => (
          <div key={s} className="space-y-3">
            <Skeleton className="w-20" />
            <SkeletonRows count={s === 0 ? 2 : 4}>
              {(i) => (
                <div key={i} className="flex items-center justify-between gap-4">
                  <Skeleton className="w-16" />
                  <Skeleton className="w-24" />
                </div>
              )}
            </SkeletonRows>
          </div>
        )}
      </SkeletonRows>
      <Skeleton className="w-14" />
      <div className="flex gap-2">
        <Skeleton variant="block" className="h-6 w-24" />
        <Skeleton variant="block" className="h-6 w-20" />
      </div>
      <div className="space-y-2">
        <Skeleton variant="block" className="h-10 w-full" />
        <Skeleton variant="block" className="h-10 w-full" />
      </div>
    </div>
  )
}
