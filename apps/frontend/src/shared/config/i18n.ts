import i18n from 'i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import HttpBackend from 'i18next-http-backend'
import { initReactI18next } from 'react-i18next'

i18n
  .use(HttpBackend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .on('languageChanged', (language) => {
    document.documentElement.lang = i18n.resolvedLanguage ?? language
  })
  .init({
    supportedLngs: ['en', 'ru'],
    fallbackLng: 'en',
    detection: {
      order: ['cookie', 'localStorage', 'navigator', 'htmlTag'],
      lookupLocalStorage: 'language',
      convertDetectedLanguage: (language) => language.split('-')[0],
      caches: ['cookie', 'localStorage'],
    },
    backend: { loadPath: '/locales/{{lng}}.json' },
    interpolation: { escapeValue: false },
  })
