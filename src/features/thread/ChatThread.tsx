import { Icon } from '@/components/icons'
import {
  ErrorState,
  IconButton,
  Panel,
  PanelHeader,
  Skeleton,
  SkeletonRows,
} from '@/components/ui'
import { cn } from '@/lib/cn'
import type { Message } from '@/types'
import { Composer } from './Composer'
import { MessageBubble } from './MessageBubble'

interface ChatThreadProps {
  data: Message[] | null
  contactName: string
  error?: string
  onRetry?: () => void
  className?: string
}

export function ChatThread({ data, contactName, error, onRetry, className }: ChatThreadProps) {
  return (
    <Panel className={cn('min-w-0 lg:flex-1', className)} data-panel="thread">
      <PanelHeader
        title={contactName}
        trailing={
          <div className="flex items-center gap-1.5">
            <IconButton name="kebab" label="More actions" tone="muted" />
            <IconButton name="moon" label="Snooze" tone="muted" />
            <IconButton name="archive" label="Archive" tone="solid" />
          </div>
        }
      />

      <div className="px-5 py-4 lg:min-h-0 lg:flex-1 lg:overflow-y-auto">
        {error ? (
          <ErrorState message={error} onRetry={onRetry} />
        ) : !data ? (
          <ThreadSkeleton />
        ) : (
          <>
            <div className="mb-4 flex justify-center">
              <span className="bg-surface-muted text-ink rounded-lg px-3 py-1.5 text-xs font-semibold">
                28 August 2025
              </span>
            </div>
            <ol className="space-y-3">
              {data.map((m, i) => (
                <li key={m.id} className="animate-rise" style={{ animationDelay: `${i * 60}ms` }}>
                  <MessageBubble message={m} />
                </li>
              ))}
            </ol>
          </>
        )}
      </div>

      <Composer />
    </Panel>
  )
}

function ThreadSkeleton() {
  const widths = ['70%', '78%', '52%', '74%', '44%', '46%', '80%', '62%']
  return (
    <div className="space-y-3">
      <div className="mb-4 flex justify-center">
        <Skeleton className="h-6 w-28" variant="block" />
      </div>
      <SkeletonRows count={8}>
        {(i) => {
          const outbound = i % 2 === 1
          return (
            <div
              key={i}
              className={`flex items-start gap-2 ${outbound ? 'flex-row-reverse' : ''}`}
            >
              <Skeleton
                variant="block"
                className={outbound ? 'bg-bubble-out/60' : 'bg-bubble-in'}
                style={{ width: widths[i], height: i % 3 === 2 ? 40 : 62 }}
              />
              <div className="flex flex-col items-center gap-1 pt-1">
                <span className="text-muted text-[11px] tabular-nums">
                  {['23:08', '23:08', '23:16', '23:16', '23:17', '23:20', '23:20', '23:23'][i]}
                </span>
                {outbound && <Icon name="check" size={13} className="text-receipt" />}
              </div>
            </div>
          )
        }}
      </SkeletonRows>
    </div>
  )
}
