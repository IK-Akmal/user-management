import type { ComponentProps } from 'react'

import { cn } from 'cn'

export const Alert = ({ className, ...props }: ComponentProps<'div'>) => (
  <div
    data-slot="alert"
    role="alert"
    className={cn(
      'mb-4 flex w-full flex-wrap items-center gap-3 rounded-lg border border-red-200 bg-red-100 p-4 text-sm text-red-900',
      className,
    )}
    {...props}
  />
)
