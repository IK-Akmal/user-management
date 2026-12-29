import { useState } from 'react'

import { useMutation } from '@tanstack/react-query'

import { getSelection, type SelectionItem, type UsersPage } from '@/entities/user'

const empty: ReadonlyMap<string, boolean> = new Map()

export const useSelection = (search: string, page: UsersPage | undefined, onChange: () => void) => {
  const { total = 0, selectionLimit: limit = 0 } = page?.meta ?? {}
  const rows = page?.foundUsers ?? []
  const [items, setItems] = useState(empty)
  const { mutate, reset, isPending, error } = useMutation({
    mutationFn: () => getSelection(search),
  })

  const replace = (next: ReadonlyMap<string, boolean>) => {
    onChange()
    reset()
    setItems(next)
  }

  const toggle = ({ id, isBlocked }: SelectionItem) => {
    const next = new Map(items)
    if (next.has(id)) next.delete(id)
    else if (next.size < limit) next.set(id, isBlocked)
    replace(next)
  }

  const all = total > 0 && items.size === total && rows.every(({ id }) => items.has(id))
  const toggleAll = () => {
    if (all) return replace(empty)
    if (total > limit) return
    onChange()
    mutate(undefined, {
      onSuccess: (rows) => setItems(new Map(rows.map(({ id, isBlocked }) => [id, isBlocked]))),
    })
  }

  const statuses = new Set(items.values())
  return {
    items,
    all,
    toggle,
    toggleAll,
    clear: () => replace(empty),
    limit: total > limit ? limit : undefined,
    canSelectAll: rows.length > 0 && total <= limit,
    atLimit: items.size >= limit,
    available: {
      block: statuses.has(false),
      unblock: statuses.has(true),
      remove: items.size > 0,
      purge: !!page?.meta.unverified,
    },
    pending: isPending,
    error,
  }
}

export type Selection = ReturnType<typeof useSelection>
