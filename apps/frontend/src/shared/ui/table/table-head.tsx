import type * as React from 'react'

import { cn } from 'cn'

export const TableHead = ({ className, ...props }: React.ComponentProps<'th'>) => {
  return <th data-slot="table-head" className={cn('text-left font-medium', className)} {...props} />
}
