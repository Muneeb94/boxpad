import { useEffect, useState } from 'react'
import { BootSplash } from '@/features/boot/BootSplash'
import type { SectionId } from '@/features/boot/sections'
import { useBootSequence } from '@/features/boot/useBootSequence'
import { ConversationList } from '@/features/conversations/ConversationList'
import { DetailsPanel } from '@/features/details/DetailsPanel'
import { InboxSidebar } from '@/features/inbox/InboxSidebar'
import { MobileViewSwitcher } from '@/features/shell/MobileViewSwitcher'
import { TopNav } from '@/features/shell/TopNav'
import { ChatThread } from '@/features/thread/ChatThread'
import { cn } from '@/lib/cn'

const OWNER = 'Michael Johnson'

export default function App() {
  const { phases, data, errors, complete, retry } = useBootSequence()
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [mobileView, setMobileView] = useState<SectionId>('thread')

  useEffect(() => {
    if (selectedId === null && data.conversations?.length) {
      setSelectedId(data.conversations[0].id)
    }
  }, [data.conversations, selectedId])

  const selected = data.conversations?.find((c) => c.id === selectedId) ?? null

  const landed = (id: SectionId) => phases[id] === 'ready'

  const show = (id: SectionId) => cn(mobileView === id ? 'flex' : 'hidden lg:flex')

  return (
    <>
      <BootSplash phases={phases} complete={complete} />

      <div className="flex min-h-full flex-col gap-2 p-2 sm:gap-3 sm:p-3 lg:h-full">
        <TopNav user={OWNER} />
        <MobileViewSwitcher value={mobileView} onChange={setMobileView} />

        <main className="flex flex-col gap-2 lg:min-h-0 lg:flex-1 lg:flex-row lg:gap-3 lg:overflow-hidden">
          <InboxSidebar
            className={show('inbox')}
            data={landed('inbox') ? data.inbox : null}
            error={errors.inbox}
            onRetry={retry}
          />

          <ConversationList
            className={show('conversations')}
            owner={OWNER}
            data={landed('conversations') ? data.conversations : null}
            selectedId={selectedId}
            onSelect={(id) => {
              setSelectedId(id)
              setMobileView('thread')
            }}
            error={errors.conversations}
            onRetry={retry}
          />

          <ChatThread
            className={show('thread')}
            contactName={selected?.name ?? OWNER}
            data={landed('thread') ? data.thread : null}
            error={errors.thread}
            onRetry={retry}
          />

          <DetailsPanel
            className={show('details')}
            data={landed('details') ? data.details : null}
            error={errors.details}
            onRetry={retry}
          />
        </main>
      </div>
    </>
  )
}
