import { useState } from 'react'
import { IconButton } from '@/components/ui'

export function Composer() {
  const [value, setValue] = useState('')

  return (
    <div className="shrink-0 px-4 pb-4">
      <form
        onSubmit={(e) => {
          e.preventDefault()
          setValue('')
        }}
        className="border-line rounded-panel border p-3"
      >
        <label htmlFor="composer" className="sr-only">
          Message
        </label>
        <textarea
          id="composer"
          rows={2}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Type something...."
          className="placeholder:text-placeholder text-ink w-full resize-none bg-transparent text-sm outline-none"
        />

        <div className="mt-1 flex items-center justify-between">
          <div className="flex items-center gap-0.5">
            <IconButton name="image" label="Attach image" />
            <IconButton name="video" label="Attach video" />
            <IconButton name="note" label="Insert note" />
            <IconButton name="emoji" label="Insert emoji" />
            <IconButton name="reply" label="Reply" />
          </div>
          <div className="flex items-center gap-0.5">
            <IconButton name="bolt" label="AI assist" />
            <IconButton name="mic" label="Record voice note" />
          </div>
        </div>
      </form>
    </div>
  )
}
