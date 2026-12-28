import type { ComponentProps } from 'react'

import { cn } from 'cn'
import { AlertDialog } from 'radix-ui'

export const AlertDialogContent = ({
  className,
  ...props
}: ComponentProps<typeof AlertDialog.Content>) => (
  <AlertDialog.Portal>
    <AlertDialog.Overlay className="fixed inset-0 z-50 bg-foreground/40" />
    <AlertDialog.Content
      data-slot="alert-dialog-content"
      className={cn(
        'fixed top-1/2 left-1/2 z-50 grid w-[92vw] max-w-[420px] -translate-1/2 gap-4 rounded-2xl bg-background p-6 shadow-lg',
        className,
      )}
      {...props}
    />
  </AlertDialog.Portal>
)
