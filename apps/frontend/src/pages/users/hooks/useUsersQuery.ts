import { useDeferredValue, useState, useTransition } from 'react'

import { useDebouncedCallback, useSetState } from '@mantine/hooks'
import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { useLoaderData } from 'react-router'

import { getUsers, type SortKey, type UsersParams } from '@/entities/user'
import type { sessionLoader } from '@/features/auth/routes'

export const useUsersQuery = () => {
  const session = useLoaderData<typeof sessionLoader>()
  const [search, setSearch] = useState('')
  const [transitioning, startTransition] = useTransition()

  const [params, setParams] = useSetState<UsersParams>({
    search: '',
    page: 1,
    sort: { key: 'lastLogin', direction: 'desc' },
  })
  const { page, sort, search: filter } = params
  const { data, error, refetch, isFetching, isPending, isPlaceholderData } = useQuery({
    queryKey: ['users', params],
    queryFn: ({ signal }) => getUsers(params, signal),
    placeholderData: keepPreviousData,
    gcTime: 0,
  })
  const deferredPage = useDeferredValue(data)
  const visiblePage = deferredPage?.actor.id === data?.actor.id ? deferredPage : data

  const waitingForData = isPending || isFetching || isPlaceholderData
  const waitingForRender = transitioning || search !== filter || visiblePage !== data

  const lastPage = Math.max(1, data?.meta.totalPages ?? 1)
  if (data && !isPlaceholderData && page > lastPage) setParams({ page: lastPage })

  const updateParams = (changes: Partial<UsersParams>) => startTransition(() => setParams(changes))

  const filterUsers = useDebouncedCallback(
    (search: string) => updateParams({ search, page: 1 }),
    250,
  )

  const searchFor = (value: string) => {
    setSearch(value)
    if (value && value === filter && !transitioning) return filterUsers.cancel()
    filterUsers(value)
    if (!value) filterUsers.flush()
  }

  const onPageChange = (page: number) => updateParams({ page })

  const onSort = (key: SortKey) => {
    const descending = key === sort.key ? sort.direction === 'asc' : key === 'lastLogin'
    updateParams({ page: 1, sort: { key, direction: descending ? 'desc' : 'asc' } })
  }

  return {
    actor: data?.actor ?? session,
    page: data,
    error,
    refetch,
    updating: waitingForData || waitingForRender,
    loading: isPending,
    search,
    searchFor,
    table: visiblePage && { page: visiblePage, sort, onSort, onPageChange },
  }
}

export type UsersQuery = ReturnType<typeof useUsersQuery>
