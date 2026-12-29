import { useTranslation } from 'react-i18next'
import { useRouteError } from 'react-router'

import { errorMessage } from '@/shared/api'
import { Button } from '@/shared/ui/button'

export const RouteError = () => {
  const { t } = useTranslation()
  const error = useRouteError()
  return (
    <main className="text-center p-5">
      <p role="alert">{t(errorMessage(error))}</p>
      <Button className="mt-4" onClick={() => location.reload()}>
        {t('retry')}
      </Button>
    </main>
  )
}
