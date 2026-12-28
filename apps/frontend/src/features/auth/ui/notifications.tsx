import { X } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Toaster } from 'sonner'

import { useSessionNotice } from '../hooks/useSessionNotice'

const classNames = {
  toast:
    'flex w-full items-center gap-3 rounded-xl border border-zinc-700 bg-zinc-900 py-3 pl-3 pr-2 font-sans shadow-lg shadow-black/20',
  title: 'text-sm font-medium leading-5 text-zinc-50',
  icon: 'grid size-8 shrink-0 place-items-center rounded-full bg-current/10 [&_svg]:size-4',
  closeButton:
    'order-last ml-auto grid size-8 shrink-0 place-items-center rounded-lg bg-transparent! text-zinc-400! transition-colors hover:bg-white/10! hover:text-white! focus-visible:ring-2 focus-visible:ring-white [&_svg]:size-4',
  success: 'text-emerald-400',
  info: 'text-sky-400',
  warning: 'text-amber-400',
  error: 'text-rose-400',
}

export const Notifications = () => {
  const { t } = useTranslation()
  useSessionNotice()
  return (
    <Toaster
      position="top-right"
      theme="dark"
      offset={20}
      mobileOffset={12}
      closeButton
      icons={{ close: <X /> }}
      containerAriaLabel={t('notifications')}
      toastOptions={{
        unstyled: true,
        closeButtonAriaLabel: t('dismiss'),
        classNames,
      }}
    />
  )
}
