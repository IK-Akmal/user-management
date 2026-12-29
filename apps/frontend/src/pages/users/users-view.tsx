import { useTranslation } from 'react-i18next'
import { Navigate } from 'react-router'

import { Notifications } from '@/features/auth/ui/notifications'
import { ActionConfirmation, UsersToolbar } from '@/features/bulk-actions'
import { Alert } from '@/shared/ui/alert'
import { Button } from '@/shared/ui/button'
import { Loading } from '@/shared/ui/loading'
import { Header } from '@/widgets/header'
import { UsersTable } from '@/widgets/user-table'

import { useUsers } from './hooks/useUsers'
import type { UsersQuery } from './hooks/useUsersQuery'

export const UsersView = ({ list }: { list: UsersQuery }) => {
  const { t } = useTranslation()
  const users = useUsers(list)
  const { actor, redirect, confirmation, retry } = users

  if (redirect) return <Navigate to={redirect} replace />

  return (
    <>
      <Notifications />
      <title>{t('users') + ' · ' + t('brand')}</title>
      <Header email={actor.email} busy={users.busy} />
      <main className="workspace py-5 sm:py-8">
        <h1 className="sr-only">{t('users')}</h1>
        {users.issue && (
          <Alert>
            {t(users.issue, { limit: users.limit })}
            {retry && (
              <Button
                variant="danger"
                className="ml-auto"
                onClick={retry.onClick}
                disabled={users.refreshing}
              >
                {t(retry.label)}
              </Button>
            )}
          </Alert>
        )}
        <section aria-label={t('usersList')} aria-busy={users.refreshing}>
          <UsersToolbar {...users.toolbar} />
          {users.loading && <Loading />}
          {users.table && <UsersTable {...users.table} />}
        </section>
        {confirmation && <ActionConfirmation actor={actor} {...confirmation} />}
      </main>
    </>
  )
}
