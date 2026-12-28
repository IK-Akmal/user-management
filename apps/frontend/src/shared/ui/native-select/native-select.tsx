import type * as React from 'react'

import { cn } from 'cn'
import { ChevronDownIcon } from 'lucide-react'

export const NativeSelect = ({ className, ...props }: React.ComponentProps<'select'>) => {
  return (
    <div
      className="relative w-fit has-[select:disabled]:opacity-50"
      data-slot="native-select-wrapper"
    >
      <select
        data-slot="native-select"
        className={cn(
          'h-9.5 w-full appearance-none rounded-md border bg-background pl-3 pr-8 text-sm text-foreground',
          'focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50',
          'aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40',
          className,
        )}
        {...props}
      />
      <ChevronDownIcon
        className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-muted-foreground opacity-50 select-none"
        aria-hidden="true"
        data-slot="native-select-icon"
      />
    </div>
  )
}
