import { QueryClient } from '@tanstack/react-query'
import ky, { type HTTPError, isHTTPError, isNetworkError } from 'ky'

export const api = ky.create({ prefix: '/api', cache: 'no-store', retry: 0, timeout: false })
export const client = new QueryClient({
  defaultOptions: { queries: { retry: false }, mutations: { networkMode: 'always' } },
})

export const accessDenied = (
  error: unknown,
): error is HTTPError & { response: { status: 401 | 403 } } =>
  isHTTPError(error) && (error.response.status === 401 || error.response.status === 403)

export const errorMessage = (error: unknown) => (isNetworkError(error) ? 'offline' : 'failure')
