import type * as React from 'react'

import { cn } from 'cn'
import { CheckIcon, MinusIcon } from 'lucide-react'
import { Checkbox as CheckboxPrimitive } from 'radix-ui'

const Checkbox = ({
  className,
  checked,
  ...props
}: React.ComponentProps<typeof CheckboxPrimitive.Root>) => {
  const Indicator = checked === 'indeterminate' ? MinusIcon : CheckIcon
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      checked={checked}
      className={cn(
        'inline-grid align-middle size-4 place-content-center rounded border border-input shadow-xs bg-background focus-visible:ring-ring focus-visible:ring-2 disabled:opacity-50 data-[state=checked]:bg-primary data-[state=indeterminate]:bg-primary text-white',
        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="grid place-content-center text-current transition-none"
      >
        <Indicator className="size-3.5" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
