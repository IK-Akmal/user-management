import type { ComponentProps } from 'react'

import { cn } from 'cn'

export const Field = ({ className, ...props }: ComponentProps<'div'>) => (
  <div data-slot="field" role="group" className={cn('grid gap-2', className)} {...props} />
)
