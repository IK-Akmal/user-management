import { useTranslation } from 'react-i18next'

import type { UsersPage } from '@/entities/user'
import { Button } from '@/shared/ui/button'
import { Table, TableBody } from '@/shared/ui/table'

import { Columns, type HeadProps } from './columns'
import { Pagination } from './pagination'
import { UserRow } from './user-row'

import styles from './columns.module.css'

type TableProps = HeadProps & {
  page: UsersPage
  onPageChange: (page: number) => void
  clearSearch?: () => void
}

export const UsersTable = ({ page, onPageChange, clearSearch, ...options }: TableProps) => {
  const { t } = useTranslation()
  const { actor, foundUsers, meta } = page
  const { busy, locked, selection } = options

  return (
    <>
      <Table className={styles.directory} aria-label={t('usersList')}>
        <Columns {...options} />
        <TableBody>
          {foundUsers.map((user) => (
            <UserRow
              key={user.id}
              user={user}
              current={actor.id === user.id}
              selection={selection}
              disabled={locked}
            />
          ))}
        </TableBody>
      </Table>
      {meta.total > 0 ? (
        <Pagination meta={meta} onPageChange={onPageChange} busy={busy} />
      ) : (
        <div role="status" className="p-12 text-center">
          <p className="mb-4">{t(clearSearch ? 'noResults' : 'empty')}</p>
          {clearSearch && (
            <Button variant="outline" onClick={clearSearch} disabled={busy}>
              {t('clear')}
            </Button>
          )}
        </div>
      )}
    </>
  )
}
