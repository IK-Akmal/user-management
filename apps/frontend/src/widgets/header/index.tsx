import { Globe, LogOut } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Form } from 'react-router'

import { Button } from '@/shared/ui/button'
import { NativeSelect, NativeSelectOption } from '@/shared/ui/native-select'

type HeaderProps = { email?: string; busy?: boolean }

export const Header = ({ email, busy }: HeaderProps) => {
  const { t, i18n } = useTranslation()
  return (
    <header className="border-b bg-background">
      <div className="workspace flex min-h-16 items-center gap-2 sm:gap-4">
        <div className="mr-auto flex items-center gap-2.5 font-semibold tracking-tight max-sm:text-sm">
          <img src="/favicon.svg" width="30" height="30" alt="" />
          {t('brand')}
        </div>
        <div className="relative flex items-center">
          <Globe className="absolute left-2 z-10 pointer-events-none max-sm:hidden" size={15} />
          <NativeSelect
            className="border-transparent hover:bg-accent w-27 sm:w-32 sm:pl-8"
            aria-label={t('language')}
            value={i18n.resolvedLanguage ?? i18n.language}
            onChange={(event) => void i18n.changeLanguage(event.target.value)}
          >
            <NativeSelectOption value="en">{t('english')}</NativeSelectOption>
            <NativeSelectOption value="ru">{t('russian')}</NativeSelectOption>
          </NativeSelect>
        </div>
        {email && (
          <>
            <span
              className="max-w-[32vw] truncate border-l pl-4 text-sm text-muted-foreground max-md:hidden"
              title={t('signedIn', { email })}
            >
              {email}
            </span>
            <Form method="post" replace>
              <Button
                type="submit"
                variant="outline"
                disabled={busy}
                aria-label={t('logout')}
                className="max-sm:px-2"
              >
                <LogOut />
                <span className="max-sm:sr-only">{t('logout')}</span>
              </Button>
            </Form>
          </>
        )}
      </div>
    </header>
  )
}
