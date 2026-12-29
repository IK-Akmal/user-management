import type * as React from 'react'

import { cn } from 'cn'

export const TableCell = ({ className, ...props }: React.ComponentProps<'td'>) => {
  return <td data-slot="table-cell" className={cn('align-middle', className)} {...props} />
}
