import type {
  Contact,
  Conversation,
  InboxSummary,
  Message,
  ThreadDetails,
} from '@/types'
import { apiGet } from './client'

interface RawUser {
  id: number
  firstName: string
  lastName: string
  email: string
  phone: string
  company?: { department?: string }
}
interface RawPost {
  id: number
  title: string
  body: string
  userId: number
}
interface RawComment {
  id: number
  body: string
  user: { id: number; fullName?: string; username: string }
}

type List<K extends string, T> = { [P in K]: T[] } & { total: number }

function clockFromId(id: number, base = 23 * 60 + 23): string {
  const minutes = (base - id * 7 + 1440) % 1440
  return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`
}

const firstSentence = (text: string) => text.split(/(?<=[.!?])\s/)[0] ?? text

export async function fetchInboxSummary(signal?: AbortSignal): Promise<InboxSummary> {
  const [users, all] = await Promise.all([
    apiGet<List<'users', RawUser>>('/users?limit=8&select=firstName,lastName,company', signal),
    apiGet<List<'users', RawUser>>('/users?limit=1&select=id', signal),
  ])

  const byDept = new Map<string, number>()
  for (const u of users.users) {
    const dept = u.company?.department ?? 'General'
    byDept.set(dept, (byDept.get(dept) ?? 0) + 1)
  }

  return {
    all: all.total,
    unassigned: Math.max(1, Math.round(all.total * 0.05)),
    teams: [...byDept].slice(0, 2).map(([name, count], i) => ({
      id: `team-${i}`,
      name,
      count,
    })),
    users: users.users.map((u, i) => ({
      id: u.id,
      name: `${u.firstName} ${u.lastName}`,
      count: i % 3 === 0 ? i + 1 : 0,
    })),
    channels: [
      { id: 'wa', name: 'Fit4Life', kind: 'whatsapp' },
      { id: 'ig', name: 'Fit4Life', kind: 'instagram' },
    ],
  }
}

export async function fetchConversations(signal?: AbortSignal): Promise<Conversation[]> {
  const [users, posts] = await Promise.all([
    apiGet<List<'users', RawUser>>('/users?limit=10&select=firstName,lastName', signal),
    apiGet<List<'posts', RawPost>>('/posts?limit=10&select=title,body', signal),
  ])

  return users.users.map((u, i) => ({
    id: u.id,
    contactId: u.id,
    name: `${u.firstName} ${u.lastName}`,
    preview: firstSentence(posts.posts[i]?.body ?? posts.posts[0]?.body ?? ''),
    timestamp: clockFromId(i),
    unread: i % 4 === 1,
  }))
}

export async function fetchMessages(signal?: AbortSignal): Promise<Message[]> {
  const { comments } = await apiGet<List<'comments', RawComment>>(
    '/comments?limit=8&select=body,user',
    signal,
  )

  return comments.map((c, i) => ({
    id: c.id,
    body: c.body,
    timestamp: clockFromId(comments.length - i, 23 * 60 + 8),
    direction: i % 2 === 0 ? 'inbound' : 'outbound',
    read: true,
  }))
}

export async function fetchThreadDetails(
  contactId: number,
  signal?: AbortSignal,
): Promise<ThreadDetails> {
  const user = await apiGet<RawUser>(
    `/users/${contactId}?select=firstName,lastName,email,phone,company`,
    signal,
  )

  const contact: Contact = {
    id: contactId,
    firstName: user.firstName,
    lastName: user.lastName,
    fullName: `${user.firstName} ${user.lastName}`,
    email: user.email,
    phone: user.phone,
    labels: ['Closed Won', 'Chicago'],
  }

  return {
    assignee: 'James West',
    team: user.company?.department ?? 'Sales Team',
    contact,
    notes: ['Strong potential for future upgrades'],
    otherChats: [
      { id: 'ig-1', name: 'Fit4Life', preview: 'On my way!', date: '08/08/25' },
    ],
  }
}
