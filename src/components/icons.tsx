import type { SVGProps } from 'react'

export type IconName =
  | 'inbox'
  | 'contacts'
  | 'sparkles'
  | 'workflows'
  | 'campaigns'
  | 'settings'
  | 'search'
  | 'sliders'
  | 'compose'
  | 'panel'
  | 'chevron'
  | 'kebab'
  | 'moon'
  | 'archive'
  | 'image'
  | 'video'
  | 'note'
  | 'emoji'
  | 'reply'
  | 'bolt'
  | 'mic'
  | 'tag'
  | 'plus'
  | 'user'
  | 'users'
  | 'check'

const PATHS: Record<IconName, string> = {
  inbox: 'M3 12h5l2 3h4l2-3h5M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z',
  contacts: 'M16 19v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1M9 10a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm13 9v-1a4 4 0 0 0-3-3.87M16 3.13A4 4 0 0 1 16 11',
  sparkles: 'm12 3 1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9L12 3Zm6 11 .9 2.1 2.1.9-2.1.9L18 21l-.9-2.1-2.1-.9 2.1-.9L18 14Z',
  workflows: 'M12 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm-6 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm12 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM12 8v3m0 0H6v5m6-5h6v5',
  campaigns: 'M12 3a9 9 0 1 0 9 9M12 7a5 5 0 1 0 5 5m-5 0 8-8',
  settings: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8-3a8 8 0 0 0-.13-1.4l2-1.55-2-3.46-2.35.94A8 8 0 0 0 15 5.1L14.6 2.6h-4L10.2 5.1a8 8 0 0 0-2.52 1.43L5.33 5.6l-2 3.46 2 1.55A8 8 0 0 0 5.2 12c0 .48.05.94.13 1.4l-2 1.55 2 3.46 2.35-.94A8 8 0 0 0 10.2 18.9l.4 2.5h4l.4-2.5a8 8 0 0 0 2.52-1.43l2.35.94 2-3.46-2-1.55c.08-.46.13-.92.13-1.4Z',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm5.5-1.5L21 21',
  sliders: 'M4 8h10m3 0h3M4 16h3m3 0h10M14 5v6M7 13v6',
  compose: 'M4 20h4L20 8a2.8 2.8 0 0 0-4-4L4 16v4Zm10-14 4 4',
  panel: 'M4 4h16v16H4V4Zm5 0v16',
  chevron: 'm6 9 6 6 6-6',
  kebab: 'M12 6.5h.01M12 12h.01M12 17.5h.01',
  moon: 'M20 14.5A8 8 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z',
  archive: 'M4 8h16M5 8v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8M4 4h16v4H4V4Zm6 8h4',
  image: 'M4 5h16v14H4V5Zm0 10 4-4 5 5m2-3 2-2 3 3M9.5 9.5h.01',
  video: 'M4 6h11v12H4V6Zm11 4 5-3v10l-5-3',
  note: 'M5 4h14v16H5V4Zm3 5h8m-8 4h8m-8 4h5',
  emoji: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM9 10h.01M15 10h.01M8.5 14.5a4.5 4.5 0 0 0 7 0',
  reply: 'M10 8V4L3 11l7 7v-4c4.5 0 7.5 1.5 9 5 0-6-3-11-9-11Z',
  bolt: 'M13 2 4 14h7l-1 8 9-12h-7l1-8Z',
  mic: 'M12 15a3 3 0 0 0 3-3V6a3 3 0 1 0-6 0v6a3 3 0 0 0 3 3Zm7-3a7 7 0 0 1-14 0m7 7v3',
  tag: 'M4 4h7l9 9-7 7-9-9V4Zm3.5 3.5h.01',
  plus: 'M12 5v14M5 12h14',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-8 8a8 8 0 0 1 16 0',
  users: 'M16 19v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1M9 10a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm13 9v-1a4 4 0 0 0-3-3.87',
  check: 'm4 12 5 5L20 6',
}

interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'name'> {
  name: IconName
  size?: number
}

export function Icon({ name, size = 20, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      <path d={PATHS[name]} />
    </svg>
  )
}

export function ReadReceipt({ className }: { className?: string }) {
  return (
    <svg
      width={16}
      height={16}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-label="Read"
    >
      <path d="m2 13 4 4 8-9" />
      <path d="m10 13 3 3 8-9" />
    </svg>
  )
}
