import { useTranslation } from 'react-i18next'
import { Link, useMatch, useNavigation } from 'react-router'

import { AuthForm } from '@/features/auth/ui/auth-form'
import { Notifications } from '@/features/auth/ui/notifications'

export const AuthPage = () => {
  const signup = !!useMatch('/register')
  const { t } = useTranslation()
  const busy = useNavigation().state !== 'idle'
  const title = t(signup ? 'create' : 'welcome')

  return (
    <>
      <Notifications />
      <title>{title + ' · ' + t('brand')}</title>
      <h1 className="mb-1.5 text-2xl font-semibold tracking-tight">{title}</h1>
      <p className="mb-6 text-sm text-muted-foreground">
        {t(signup ? 'registerIntro' : 'loginIntro')}
      </p>
      <AuthForm key={signup ? 'register' : 'login'} signup={signup} busy={busy} />
      <p className="mt-6 text-center text-muted-foreground text-sm">
        {t(signup ? 'hasAccount' : 'noAccount')}{' '}
        <Link className="text-foreground" to={signup ? '/login' : '/register'}>
          {t(signup ? 'signIn' : 'signUp')}
        </Link>
      </p>
    </>
  )
}
