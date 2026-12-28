import type { User } from '../model'

export const getInitials = (name: string) =>
  name
    .trim()
    .split(/\s+/, 2)
    .map((word) => Array.from(word)[0])
    .join('')
    .toUpperCase()

export const getUserStatus = (user: User) => {
  if (user.isBlocked) return 'blocked'
  return user.emailVerifiedAt ? 'active' : 'unverified'
}
