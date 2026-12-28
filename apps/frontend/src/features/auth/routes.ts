import { isHTTPError } from 'ky'
import { type ActionFunctionArgs, type LoaderFunctionArgs, redirect } from 'react-router'

import type { User } from '@/entities/user'
import { accessDenied, api, client, errorMessage } from '@/shared/api'

export const sessionLoader = async ({ request }: LoaderFunctionArgs) => {
  try {
    return await api.get('auth/me', { signal: request.signal }).json<User>()
  } catch (error) {
    if (!accessDenied(error)) throw error
    throw redirect(error.response.status === 403 ? '/login?notice=blocked' : '/login')
  }
}

export const authAction =
  (mode: 'register' | 'login') =>
  async ({ request }: ActionFunctionArgs) => {
    const signup = mode === 'register'
    try {
      await api.post('auth/' + mode, { json: await request.json(), signal: request.signal })
      if (!signup) client.clear()
      return redirect(signup ? '/login?notice=registered' : '/')
    } catch (error) {
      if (!isHTTPError(error)) return errorMessage(error)
      const { status } = error.response
      if (status === 400) return 'invalidFields'
      if (signup && status === 409) return 'duplicate'
      if (!signup && status === 401) return 'invalidLogin'
      if (!signup && status === 403) return 'blockedLogin'
      return 'failure'
    }
  }

export const logoutAction = async () => {
  try {
    await api.post('auth/logout')
  } catch (error) {
    if (!accessDenied(error)) return errorMessage(error)
  }
  return redirect('/login?notice=logout')
}
