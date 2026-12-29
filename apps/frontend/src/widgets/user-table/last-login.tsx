import { useTranslation } from 'react-i18next'
import ReactTimeAgo from 'react-time-ago'

import { timeStyle } from './time-style'

export const LastLogin = ({ value }: { value: string | null }) => {
  const { t, i18n } = useTranslation()
  if (!value) return t('never')
  const locale = i18n.resolvedLanguage ?? i18n.language
  const date = new Date(value)
  const exact = date.toLocaleString(locale, { dateStyle: 'long', timeStyle: 'medium' })
  return (
    <ReactTimeAgo
      date={date.getTime()}
      locale={locale}
      timeStyle={timeStyle}
      formatVerboseDate={() => exact}
      aria-label={exact}
    />
  )
}
