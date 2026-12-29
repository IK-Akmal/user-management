import { ArrowDown, ArrowUp, ChevronsUpDown } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import type { Sort, SortKey } from '@/entities/user'
import type { Selection } from '@/features/bulk-actions'
import { Button } from '@/shared/ui/button'
import { Checkbox } from '@/shared/ui/checkbox'
import { TableHead, TableHeader, TableRow } from '@/shared/ui/table'

const columns = ['name', 'email', 'status', 'lastLogin'] as const
const directions = {
  asc: { label: 'ascending', icon: ArrowUp },
  desc: { label: 'descending', icon: ArrowDown },
} as const

export type HeadProps = {
  sort: Sort
  onSort: (key: SortKey) => void
  busy: boolean
  locked: boolean
  selection: Selection
}

export const Columns = ({ sort, onSort, busy, locked, selection }: HeadProps) => {
  const { t } = useTranslation()
  const { all, items, toggleAll, canSelectAll } = selection
  const checked = !all && items.size ? 'indeterminate' : all

  return (
    <TableHeader>
      <TableRow>
        <TableHead scope="col">
          <Checkbox
            checked={checked}
            onCheckedChange={toggleAll}
            disabled={locked || !canSelectAll}
            aria-label={t('selectAll')}
          />
        </TableHead>
        {columns.map((field) => {
          const direction = field === sort.key ? directions[sort.direction] : undefined
          const Icon = direction?.icon ?? ChevronsUpDown
          return (
            <TableHead key={field} scope="col" aria-sort={direction?.label}>
              <Button
                variant="ghost"
                size="compact"
                className="min-h-8 text-xs"
                onClick={() => onSort(field)}
                disabled={busy}
                aria-label={t('sort', { column: t(field) })}
              >
                {t(field)}
                <Icon />
              </Button>
            </TableHead>
          )
        })}
      </TableRow>
    </TableHeader>
  )
}
