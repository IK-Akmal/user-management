import { useUsersQuery } from './hooks/useUsersQuery'
import { UsersView } from './users-view'

export const UsersPage = () => {
  const list = useUsersQuery()
  return <UsersView key={list.actor.id} list={list} />
}
