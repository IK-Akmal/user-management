import { useTranslation } from 'react-i18next'

export const Loading = () => {
  const { t } = useTranslation()
  return (
    <div className="text-center p-5" role="status">
      {t('loading')}
    </div>
  )
}
