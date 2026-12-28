import type { ComponentProps } from 'react'

export const FieldError = ({ children, ...props }: ComponentProps<'div'>) =>
  children && (
    <div role="alert" data-slot="field-error" className="text-destructive text-sm" {...props}>
      {children}
    </div>
  )
