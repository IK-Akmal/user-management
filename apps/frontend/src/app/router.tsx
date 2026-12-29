import { createBrowserRouter, redirect } from 'react-router'

import { authAction, logoutAction, sessionLoader } from '@/features/auth/routes'
import { VerifyEmail } from '@/pages/verify-email'
import { client } from '@/shared/api'
import { Loading } from '@/shared/ui/loading'

import { AuthLayout } from './auth-layout'
import { RouteError } from './route-error'

const authPage = async () => ({ Component: (await import('@/pages/auth')).AuthPage })

export const router = createBrowserRouter([
  {
    ErrorBoundary: RouteError,
    HydrateFallback: Loading,
    children: [
      {
        path: '/',
        loader: sessionLoader,
        action: logoutAction,
        lazy: async () => ({
          Component: (await import('@/pages/users')).UsersPage,
        }),
      },
      {
        Component: AuthLayout,
        children: [
          {
            path: '/login',
            loader: () => client.clear(),
            action: authAction('login'),
            lazy: authPage,
          },
          {
            path: '/register',
            action: authAction('register'),
            lazy: authPage,
          },
          { path: '/verify-email', Component: VerifyEmail },
        ],
      },
      { path: '*', loader: () => redirect('/') },
    ],
  },
])
