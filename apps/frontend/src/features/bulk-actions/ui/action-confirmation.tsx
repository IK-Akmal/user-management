import { useRef } from 'react'

import { AlertDialog } from 'radix-ui'
import { useTranslation } from 'react-i18next'

import type { ChangeUsersParams, User } from '@/entities/user'
import { AlertDialogContent } from '@/shared/ui/alert-dialog'
import { Button } from '@/shared/ui/button'

type ConfirmationProps = {
  actor: User
  prompt: ChangeUsersParams
  close: () => void
  confirm: () => void
}

export const ActionConfirmation = ({ actor, prompt, close, confirm }: ConfirmationProps) => {
  const { t } = useTranslation()
  const trigger = useRef<HTMLElement | null>(null)

  const { operation, userIds } = prompt
  const blocking = operation === 'block'
  const purge = operation === 'purge'
  const deletesSelf = purge
    ? !actor.emailVerifiedAt
    : operation === 'remove' && userIds.includes(actor.id)
  const message = purge ? 'purgePrompt' : 'deletePrompt'

  return (
    <AlertDialog.Root open onOpenChange={close}>
      <AlertDialogContent
        onOpenAutoFocus={() => {
          if (document.activeElement instanceof HTMLElement)
            trigger.current = document.activeElement
        }}
        onCloseAutoFocus={(event) => {
          event.preventDefault()
          trigger.current?.focus()
        }}
      >
        <AlertDialog.Title className="text-xl font-semibold">
          {t(blocking ? 'selfBlock' : operation)}
        </AlertDialog.Title>
        <AlertDialog.Description>
          {t(blocking ? 'selfBlockText' : message, { count: userIds.length })}
          {deletesSelf && (
            <span className="block mt-4 text-destructive">
              {t(purge ? 'purgeSelfWarning' : 'selfWarning')}
            </span>
          )}
        </AlertDialog.Description>
        <div className="flex justify-end gap-2 mt-2">
          <AlertDialog.Cancel asChild>
            <Button variant="outline">{t('cancel')}</Button>
          </AlertDialog.Cancel>
          <AlertDialog.Action asChild>
            <Button variant="destructive" onClick={confirm}>
              {t(blocking ? 'block' : 'delete')}
            </Button>
          </AlertDialog.Action>
        </div>
      </AlertDialogContent>
    </AlertDialog.Root>
  )
}
