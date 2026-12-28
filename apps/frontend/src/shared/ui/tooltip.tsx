import type { ComponentProps } from 'react'

import { cn } from 'cn'
import { Tooltip as TooltipPrimitive } from 'radix-ui'

export const TooltipContent = ({
  className,
  ...props
}: ComponentProps<typeof TooltipPrimitive.Content>) => (
  <TooltipPrimitive.Portal>
    <TooltipPrimitive.Content
      data-slot="tooltip-content"
      side="bottom"
      sideOffset={6}
      collisionPadding={8}
      className={cn(
        'z-50 max-w-52 rounded-md bg-foreground px-2.5 py-1.5 text-xs text-background',
        className,
      )}
      {...props}
    />
  </TooltipPrimitive.Portal>
)
