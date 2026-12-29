import { isHTTPError } from 'ky'

import { accessDenied, errorMessage } from '../../shared/api/index.ts'

type Errors = {
  query?: Error | null
  action?: Error | null
  selection?: Error | null
}

type UsersError = { redirect?: string; issue?: string; retry?: 'refresh' | 'action' | 'selection' }

const refreshRequired = (issue: string): UsersError => ({ issue, retry: 'refresh' })

export const getUsersError = ({ query, action, selection }: Errors): UsersError => {
  const denied = [query, action, selection].find(accessDenied)
  if (denied) {
    const notice = denied.response.status === 403 ? 'blocked' : 'expired'
    return { redirect: '/login?notice=' + notice }
  }

  const error = query ?? action ?? selection
  if (!error) return {}

  const http = isHTTPError(error) ? error : undefined
  if (http?.response.status === 413) return refreshRequired('selectionLimit')

  if (query) return refreshRequired(errorMessage(query))
  if (action && !http) return refreshRequired('unknownResult')

  return { issue: errorMessage(error), retry: action ? 'action' : 'selection' }
}
