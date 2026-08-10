export type LoadState = 'idle' | 'loading' | 'ready' | 'error'

export interface Contact {
  id: number
  firstName: string
  lastName: string
  fullName: string
  email: string
  phone: string
  labels: string[]
}

export interface Conversation {
  id: number
  contactId: number
  name: string
  preview: string
  timestamp: string
  unread: boolean
}

export interface Message {
  id: number
  body: string
  timestamp: string
  direction: 'inbound' | 'outbound'
  read: boolean
}

export interface Team {
  id: string
  name: string
  count: number
}

export interface InboxSummary {
  all: number
  unassigned: number
  teams: Team[]
  users: { id: number; name: string; count: number }[]
  channels: { id: string; name: string; kind: 'whatsapp' | 'instagram' }[]
}

export interface ThreadDetails {
  assignee: string
  team: string
  contact: Contact
  notes: string[]
  otherChats: { id: string; name: string; preview: string; date: string }[]
}
