import type { ComponentProps } from 'react'
import PerfectScrollbar from 'react-perfect-scrollbar'

import { cn } from '@/utils/cn'

type PerfectScrollAreaProps = ComponentProps<typeof PerfectScrollbar>

export function PerfectScrollArea({ className, ...props }: PerfectScrollAreaProps) {
  return <PerfectScrollbar className={cn('perfect-scroll-area min-h-0', className)} {...props} />
}
