import { useTranslation } from 'react-i18next'

import { getInitials, getUserStatus, type User } from '@/entities/user'
import type { Selection } from '@/features/bulk-actions'
import { Badge } from '@/shared/ui/badge'
import { Checkbox } from '@/shared/ui/checkbox'
import { TableCell, TableRow } from '@/shared/ui/table'

import { LastLogin } from './last-login'

const statusVariants = { active: 'success', blocked: 'danger', unverified: 'warning' } as const
type RowProps = {
  user: User
  current: boolean
  selection: Selection
  disabled: boolean
}

export const UserRow = ({ user, current, selection, disabled }: RowProps) => {
  const { t } = useTranslation()
  const selected = selection.items.has(user.id)
  const status = getUserStatus(user)

  return (
    <TableRow data-state={selected ? 'selected' : undefined}>
      <TableCell>
        <Checkbox
          checked={selected}
          aria-label={t('select', { name: user.email })}
          disabled={disabled || (selection.atLimit && !selected)}
          onCheckedChange={() => selection.toggle(user)}
        />
      </TableCell>
      <TableCell>
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="hidden lg:grid size-8 shrink-0 place-items-center rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold"
          >
            {getInitials(user.name)}
          </span>
          <span className="truncate font-medium" title={user.name}>
            {user.name}
          </span>
          {current && (
            <span className="shrink-0 rounded-md border bg-background px-1.5 py-0.5 text-xs text-muted-foreground">
              {t('you')}
            </span>
          )}
        </div>
      </TableCell>
      <TableCell title={user.email}>{user.email}</TableCell>
      <TableCell>
        <Badge variant={statusVariants[status]}>{t(status)}</Badge>
      </TableCell>
      <TableCell>
        <LastLogin value={user.lastLoginAt} />
      </TableCell>
    </TableRow>
  )
}
