import type * as React from 'react'

export const TableBody = (props: React.ComponentProps<'tbody'>) => (
  <tbody data-slot="table-body" {...props} />
)
