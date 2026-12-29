import { useState } from 'react'

import { useMutation } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router'
import { toast } from 'sonner'

import {
  changeUsers,
  type ChangeUsersParams,
  type Operation,
  type User,
  type UsersPage,
} from '@/entities/user'

import { useSelection } from './useSelection'

const blocksSelf = ({ operation, userIds, actorId }: ChangeUsersParams) =>
  operation === 'block' && userIds.includes(actorId)

type ActionOptions = {
  actor: User
  search: string
  page?: UsersPage
  refetch: () => void
}

export const useUserActions = ({ actor, search, page, refetch }: ActionOptions) => {
  const actorId = actor.id
  const { t } = useTranslation()
  const navigate = useNavigate()
  const mutation = useMutation({ mutationFn: changeUsers })

  const { reset } = mutation
  const selection = useSelection(search, page, reset)
  const [prompt, setPrompt] = useState<ChangeUsersParams | null>(null)

  const refresh = () => {
    selection.clear()
    refetch()
  }

  const close = () => setPrompt(null)
  const execute = (params: ChangeUsersParams) => {
    mutation.mutate(params, {
      onSuccess: ({ deletedSelf }) => {
        if (deletedSelf || blocksSelf(params)) {
          navigate('/login?notice=' + (deletedSelf ? 'deleted' : 'blocked'), { replace: true })
          return
        }
        toast.success(t(params.operation + 'Done'))
        refresh()
      },
    })
  }

  const run = (operation: Operation) => {
    const params = {
      operation,
      actorId,
      userIds: operation === 'purge' ? [] : [...selection.items.keys()],
    }
    if (operation === 'remove' || operation === 'purge' || blocksSelf(params)) {
      reset()
      setPrompt(params)
      return
    }
    execute(params)
  }

  const retry = () => {
    if (mutation.isError) run(mutation.variables.operation)
  }

  return {
    selection,
    refresh,
    run,
    confirmation: prompt && { prompt, confirm: () => execute(prompt), close },
    retry,
    pending: mutation.isPending || selection.pending,
    error: mutation.error,
  }
}
