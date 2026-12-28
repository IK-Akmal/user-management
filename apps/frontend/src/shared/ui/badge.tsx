import type { ComponentProps } from 'react'

import { cva, type VariantProps } from 'class-variance-authority'

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium before:size-1.5 before:rounded-full before:bg-current max-md:text-[.7rem] max-md:px-2',
  {
    variants: {
      variant: {
        success: 'bg-emerald-50 text-emerald-800 before:bg-emerald-500',
        danger: 'bg-rose-50 text-rose-800 before:bg-rose-500',
        warning: 'bg-amber-50 text-amber-800 before:bg-amber-500',
      },
    },
  },
)
export const Badge = ({
  variant,
  className,
  ...props
}: ComponentProps<'span'> & VariantProps<typeof badgeVariants>) => (
  <span data-slot="badge" className={badgeVariants({ variant, className })} {...props} />
)
