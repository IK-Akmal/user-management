import type { ComponentProps } from 'react'

import { cn } from 'cn'
import { Label } from 'radix-ui'

export const FieldLabel = ({ className, ...props }: ComponentProps<typeof Label.Root>) => (
  <Label.Root data-slot="field-label" className={cn('text-sm font-medium', className)} {...props} />
)
