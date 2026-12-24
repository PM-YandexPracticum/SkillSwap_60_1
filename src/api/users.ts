import type { User } from '@/shared/types'

const BASE_URL = '/db'
const STORAGE_KEY = 'skillswap_created_users'

function getCreatedUsers(): User[] {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
}

export function saveUser(user: User): void {
  const users = getCreatedUsers()
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify([...users.filter((item) => item.id !== user.id), user]),
  )
}

export async function fetchUsers(): Promise<User[]> {
  const response = await fetch(`${BASE_URL}/users.json`)
  if (!response.ok) throw new Error('Failed to fetch users')

  const users: User[] = await response.json()

  return [...users, ...getCreatedUsers()]
}

export async function fetchUserById(id: string): Promise<User | undefined> {
  const users = await fetchUsers()
  return users.find((user) => user.id === id)
}
