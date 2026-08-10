import type { CSSProperties, ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface SkeletonProps {
  className?: string
  style?: CSSProperties
  variant?: 'bar' | 'block' | 'circle'
}

export function Skeleton({ className, style, variant = 'bar' }: SkeletonProps) {
  return (
    <div
      style={style}
      className={cn(
        'animate-shimmer bg-skeleton-lite',
        variant === 'bar' && 'h-2.5 rounded-full',
        variant === 'block' && 'rounded-panel',
        variant === 'circle' && 'rounded-full',
        className,
      )}
    />
  )
}

export function SkeletonRows({
  count,
  children,
}: {
  count: number
  children: (index: number) => ReactNode
}) {
  return <>{Array.from({ length: count }, (_, i) => children(i))}</>
}
