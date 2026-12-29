import { t as translate } from 'i18next'
import TimeAgo, { type Style } from 'javascript-time-ago'
import en from 'javascript-time-ago/locale/en'
import ru from 'javascript-time-ago/locale/ru'

TimeAgo.addDefaultLocale(en)
TimeAgo.addLocale(ru)

export const timeStyle: Style = {
  labels: 'long',
  round: 'floor',
  steps: [
    { formatAs: 'now', format: (_, lng) => translate('now', { lng }) },
    { minTime: (_, { future }) => (future ? Infinity : 60), formatAs: 'minute' },
    { formatAs: 'hour' },
    {
      minTime: 24 * 60 * 60,
      format: (date, locale) => new Date(date).toLocaleDateString(locale, { dateStyle: 'medium' }),
    },
  ],
}
