import { Icon } from '@/components/icons'

export function Chip({ label }: { label: string }) {
  return (
    <span className="border-brand text-brand inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold">
      <Icon name="tag" size={13} />
      {label}
    </span>
  )
}
