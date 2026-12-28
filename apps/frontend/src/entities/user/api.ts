import { api } from '@/shared/api'

import type { ChangeUsersParams, SelectionItem, UsersPage, UsersParams } from './model'

export const getUsers = ({ page, search, sort }: UsersParams, signal: AbortSignal) =>
  api
    .get('users', {
      signal,
      searchParams: {
        page,
        count: 12,
        search,
        orderBy: sort.key === 'lastLogin' ? 'lastLoginAt' : sort.key,
        order: sort.direction,
      },
    })
    .json<UsersPage>()

export const getSelection = (search: string) =>
  api.get('users/selection', { searchParams: { search } }).json<SelectionItem[]>()

export const changeUsers = async ({ operation, userIds, actorId }: ChangeUsersParams) => {
  if (operation === 'purge') {
    return api.delete('users/unverified').json<{ deletedSelf: boolean }>()
  }

  const options = { json: { userIds } }
  if (operation === 'remove') await api.delete('users', options)
  else await api.patch('users/' + operation, options)
  return { deletedSelf: operation === 'remove' && userIds.includes(actorId) }
}
