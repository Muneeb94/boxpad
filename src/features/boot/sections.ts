import type { IconName } from '@/components/icons'

export type SectionId = 'inbox' | 'conversations' | 'thread' | 'details'

export interface HoneycombSpec {
  id: SectionId
  icon: IconName
  label: string
  origin: { x: number; y: number }
}

export const HONEYCOMBS: HoneycombSpec[] = [
  { id: 'inbox', icon: 'inbox', label: 'Inbox', origin: { x: 12.5, y: 32.9 } },
  { id: 'conversations', icon: 'contacts', label: 'Conversations', origin: { x: 23.9, y: 41.2 } },
  { id: 'thread', icon: 'workflows', label: 'Chat', origin: { x: 73.8, y: 27.2 } },
  { id: 'details', icon: 'campaigns', label: 'Details', origin: { x: 86.2, y: 42.1 } },
]

export const DECOR_HONEYCOMBS: { icon: IconName; origin: { x: number; y: number } }[] = [
  { icon: 'sparkles', origin: { x: 21.1, y: 15.0 } },
  { icon: 'contacts', origin: { x: 88.4, y: 14.5 } },
]

export const SECTION_ORDER = HONEYCOMBS.map((h) => h.id)

export const FLIGHT_MS = 750

export const STAGGER_MS = 200
