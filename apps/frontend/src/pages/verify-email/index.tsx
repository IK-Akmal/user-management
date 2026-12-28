import { useLocation } from 'react-router'

import { EmailConfirmation } from '@/features/auth/ui/email-confirmation'

export const VerifyEmail = () => {
  const { hash } = useLocation()
  const token = new URLSearchParams(hash.slice(1)).get('token')

  return <EmailConfirmation key={token} token={token} />
}
