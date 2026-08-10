import { ReadReceipt } from '@/components/icons'
import { cn } from '@/lib/cn'
import type { Message } from '@/types'

function withLinks(text: string) {
  return text.split(/(\bwww\.[^\s]+|\bhttps?:\/\/[^\s]+)/gi).map((part, i) =>
    /^(www\.|https?:\/\/)/i.test(part) ? (
      <a
        key={i}
        href={part.startsWith('http') ? part : `https://${part}`}
        target="_blank"
        rel="noreferrer noopener"
        className="underline underline-offset-2"
      >
        {part}
      </a>
    ) : (
      part
    ),
  )
}

export function MessageBubble({ message }: { message: Message }) {
  const outbound = message.direction === 'outbound'

  return (
    <div className={cn('flex items-start gap-2', outbound && 'flex-row-reverse')}>
      <div
        className={cn(
          'rounded-panel max-w-[76%] px-3.5 py-2.5 text-sm leading-relaxed',
          outbound ? 'bg-bubble-out text-ink' : 'bg-bubble-in text-ink',
        )}
      >
        {withLinks(message.body)}
      </div>

      <div className="flex shrink-0 flex-col items-center gap-0.5 pt-1">
        <time className="text-muted text-[11px] tabular-nums">{message.timestamp}</time>
        {outbound && message.read && <ReadReceipt className="text-receipt" />}
      </div>
    </div>
  )
}
