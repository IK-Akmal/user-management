export type User = {
  id: string
  name: string
  email: string
  isBlocked: boolean
  emailVerifiedAt: string | null
  lastLoginAt: string | null
}

export type SelectionItem = Pick<User, 'id' | 'isBlocked'>
export type SortKey = 'name' | 'email' | 'status' | 'lastLogin'
export type Sort = { key: SortKey; direction: 'asc' | 'desc' }
export type UsersParams = { page: number; search: string; sort: Sort }

export type UsersPage = {
  actor: User
  foundUsers: User[]
  meta: {
    total: number
    selectionLimit: number
    unverified: number
    page: number
    count: number
    totalPages: number
  }
}

export type Operation = 'block' | 'unblock' | 'remove' | 'purge'
export type ChangeUsersParams = { operation: Operation; userIds: string[]; actorId: string }
