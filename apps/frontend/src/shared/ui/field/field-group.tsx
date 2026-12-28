import type { ComponentProps } from 'react'

import { cn } from 'cn'

export const FieldGroup = ({ className, ...props }: ComponentProps<'div'>) => (
  <div data-slot="field-group" className={cn('flex flex-col gap-5', className)} {...props} />
)
