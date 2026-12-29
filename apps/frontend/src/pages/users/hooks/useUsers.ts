import { useNavigation } from 'react-router'

import { useUserActions } from '@/features/bulk-actions'

import { getUsersError } from '../users-error'
import type { UsersQuery } from './useUsersQuery'

export const useUsers = (list: UsersQuery) => {
  const actions = useUserActions(list)
  const { selection, refresh, run, confirmation } = actions
  const { retry, ...error } = getUsersError({
    query: list.error,
    action: actions.error,
    selection: selection.error,
  })

  const busy = useNavigation().state !== 'idle' || actions.pending
  const refreshing = busy || list.updating
  const locked = refreshing || retry === 'refresh'

  const onSearch = (value: string) => {
    selection.clear()
    list.searchFor(value)
  }
  const search = { value: list.search, onChange: onSearch, disabled: busy, refresh, refreshing }
  const retries = { refresh, action: actions.retry, selection: selection.toggleAll }

  return {
    ...error,
    actor: list.actor,
    loading: list.loading,
    confirmation,
    busy,
    refreshing,
    limit: list.page?.meta.selectionLimit,
    retry: retry && { onClick: retries[retry], label: retry === 'refresh' ? 'refresh' : 'retry' },
    toolbar: { search, locked, run, selection },
    table: list.table && {
      ...list.table,
      selection,
      busy: refreshing,
      locked,
      clearSearch: list.search ? () => onSearch('') : undefined,
    },
  }
}
