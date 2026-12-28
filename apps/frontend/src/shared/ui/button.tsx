import type { ComponentProps } from 'react'

import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-55 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none [&_svg]:shrink-0 [&_svg]:size-4',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-primary/90',
        destructive: 'bg-destructive text-white hover:bg-destructive/90',
        outline: 'border bg-background shadow-xs hover:bg-accent',
        danger: 'border bg-background text-destructive shadow-xs hover:bg-red-50',
        ghost: 'text-muted-foreground hover:text-primary',
      },
      size: {
        default: 'min-h-9 px-3',
        lg: 'w-full min-h-10',
        icon: 'size-9',
        sm: 'h-8 px-2',
        compact: 'gap-1 p-0 [&_svg]:size-3.5',
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  },
)

export const Button = ({
  className,
  variant,
  size,
  type = 'button',
  ...props
}: ComponentProps<'button'> & VariantProps<typeof buttonVariants>) => (
  <button
    type={type}
    data-slot="button"
    className={cn(buttonVariants({ variant, size }), className)}
    {...props}
  />
)
