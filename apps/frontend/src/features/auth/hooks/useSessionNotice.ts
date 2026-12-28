import { useEffect } from 'react'

import i18n from 'i18next'
import { useActionData, useMatch, useNavigation, useSearchParams } from 'react-router'
import { toast } from 'sonner'

type Notice = { type: 'success' | 'info' | 'warning' | 'error'; message: string }

const notices: Record<string, Notice> = {
  registered: { type: 'success', message: 'registered' },
  logout: { type: 'info', message: 'loggedOut' },
  expired: { type: 'warning', message: 'expiredSession' },
  blocked: { type: 'error', message: 'blockedLogin' },
  deleted: { type: 'info', message: 'deletedSelf' },
}

export const useSessionNotice = () => {
  const [params] = useSearchParams()
  const login = useMatch('/login')
  const failure = useActionData<string>()
  const busy = useNavigation().state !== 'idle'
  const reason = login && !failure ? params.get('notice') : null
  const notice = reason && Object.hasOwn(notices, reason) ? notices[reason] : undefined
  const type = notice?.type ?? 'error'
  const message = notice?.message ?? (busy ? undefined : failure)

  useEffect(() => {
    if (!message) return
    const id = toast[type](i18n.t(message), { id: 'session' })
    return () => {
      toast.dismiss(id)
    }
  }, [message, type])
}
