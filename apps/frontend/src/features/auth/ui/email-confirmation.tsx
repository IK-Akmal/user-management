import { useMutation } from '@tanstack/react-query'
import { isHTTPError } from 'ky'
import { Check, Mail, X } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'

import { api } from '@/shared/api'
import { Button } from '@/shared/ui/button'

const states = {
  idle: { title: 'verify', icon: Mail, message: 'verifyReady', button: 'confirm' },
  pending: { title: 'verify', icon: Mail, message: 'verifyPending', button: 'verifyPending' },
  error: { title: 'verify', icon: Mail, message: 'failure', button: 'retry' },
  success: { title: 'verified', icon: Check, message: 'verifiedText', button: null },
  invalid: { title: 'invalidLink', icon: X, message: 'invalidLinkText', button: null },
}

const tokenPattern = /^[a-f0-9]{64}$/i
const isTokenRejected = (error: unknown) => isHTTPError(error) && error.response.status === 400

export const EmailConfirmation = ({ token }: { token: string | null }) => {
  const { t } = useTranslation()
  const { mutate, status, error } = useMutation({
    mutationFn: (token: string) => api.post('auth/verify-email', { json: { token } }),
  })

  const validFormat = !!token && tokenPattern.test(token)
  const invalidLink = !validFormat || isTokenRejected(error)
  const { title, icon: Icon, message, button } = states[invalidLink ? 'invalid' : status]
  const heading = t(title)

  const confirm = () => {
    if (invalidLink) return
    mutate(token, {
      onSettled: (_, failure) => {
        if (!failure || isTokenRejected(failure)) {
          window.history.replaceState(window.history.state, '', window.location.pathname)
        }
      },
    })
  }

  return (
    <>
      <title>{heading + ' · ' + t('brand')}</title>
      <div className="text-primary mb-3">
        <Icon size={36} />
      </div>
      <h1 className="mb-1.5 text-2xl font-semibold tracking-tight">{heading}</h1>
      <p className="mb-6 text-sm text-muted-foreground" role="status">
        {t(message)}
      </p>
      {button && (
        <Button size="lg" className="mb-6" disabled={status === 'pending'} onClick={confirm}>
          {t(button)}
        </Button>
      )}
      <Link to="/login" replace>
        {t('toLogin')}
      </Link>
    </>
  )
}
