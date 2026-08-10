import { useCallback, useEffect, useRef, useState } from 'react'
import {
  fetchConversations,
  fetchInboxSummary,
  fetchMessages,
  fetchThreadDetails,
} from '@/lib/api/endpoints'
import type { Conversation, InboxSummary, Message, ThreadDetails } from '@/types'
import { FLIGHT_MS, HONEYCOMBS, STAGGER_MS, type SectionId } from './sections'

export type SectionPhase = 'idle' | 'selected' | 'flying' | 'ready' | 'error'

export interface BootData {
  inbox: InboxSummary | null
  conversations: Conversation[] | null
  thread: Message[] | null
  details: ThreadDetails | null
}

const wait = (ms: number, signal: AbortSignal) =>
  new Promise<void>((resolve, reject) => {
    const t = setTimeout(resolve, ms)
    signal.addEventListener(
      'abort',
      () => {
        clearTimeout(t)
        reject(new DOMException('Aborted', 'AbortError'))
      },
      { once: true },
    )
  })

const isAbort = (e: unknown) => e instanceof DOMException && e.name === 'AbortError'

export function useBootSequence() {
  const [phases, setPhases] = useState<Record<SectionId, SectionPhase>>({
    inbox: 'idle',
    conversations: 'idle',
    thread: 'idle',
    details: 'idle',
  })
  const [data, setData] = useState<BootData>({
    inbox: null,
    conversations: null,
    thread: null,
    details: null,
  })
  const [errors, setErrors] = useState<Partial<Record<SectionId, string>>>({})
  const [complete, setComplete] = useState(false)
  const [attempt, setAttempt] = useState(0)

  const setPhase = useCallback(
    (id: SectionId, phase: SectionPhase) => setPhases((p) => ({ ...p, [id]: phase })),
    [],
  )

  const contactIdRef = useRef(1)

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller

    const load = async (id: SectionId): Promise<unknown> => {
      switch (id) {
        case 'inbox':
          return fetchInboxSummary(signal)
        case 'conversations':
          return fetchConversations(signal)
        case 'thread':
          return fetchMessages(signal)
        case 'details':
          return fetchThreadDetails(contactIdRef.current, signal)
      }
    }

    async function run() {
      const inFlight = new Map<SectionId, Promise<unknown>>([
        ['inbox', load('inbox')],
        ['conversations', load('conversations')],
        ['thread', load('thread')],
      ])
      for (const p of inFlight.values()) p.catch(() => {})

      for (const { id } of HONEYCOMBS) {
        try {
          setPhase(id, 'selected')
          const result = await (inFlight.get(id) ?? load(id))

          if (id === 'conversations') {
            const list = result as Conversation[]
            if (list.length > 0) contactIdRef.current = list[0].contactId
          }

          setData((d) => ({ ...d, [id]: result }))

          setPhase(id, 'flying')
          await wait(FLIGHT_MS, signal)
          setPhase(id, 'ready')
          await wait(STAGGER_MS, signal)
        } catch (err) {
          if (isAbort(err)) return
          setErrors((e) => ({
            ...e,
            [id]: err instanceof Error ? err.message : 'Something went wrong.',
          }))
          setPhase(id, 'error')
        }
      }
      setComplete(true)
    }

    void run()
    return () => controller.abort()
  }, [attempt, setPhase])

  const retry = useCallback(() => {
    setPhases({ inbox: 'idle', conversations: 'idle', thread: 'idle', details: 'idle' })
    setData({ inbox: null, conversations: null, thread: null, details: null })
    setErrors({})
    setComplete(false)
    setAttempt((n) => n + 1)
  }, [])

  return { phases, data, errors, complete, retry }
}
