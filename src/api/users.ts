import type { User, AuthUser } from '@/shared/types'

const BASE_URL = '/db'
const STORAGE_KEY = 'skillswap_created_users'
const AUTH_KEY = 'skillswap_auth_user'

function getCreatedUsers(): User[] {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
}

export function saveUser(user: Partial<User>): void {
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

function saveCreatedUsers(users: User[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users))
}

function checkSuccess<T>(data: T, success: boolean): T {
  if (!success) throw new Error('Операция не выполнена')
  return data
}

export async function loginUserApi(email: string, password: string): Promise<AuthUser> {
  const users = await fetchUsers()
  const user = users.find(
    (u) =>
      u.email.toLowerCase() === email.trim().toLowerCase() &&
      u.password === password,
  )

  if (!user) {
    throw new Error('Email или пароль введён неверно')
  }

  const authUser: AuthUser = {
    id: user.id,
    name: user.name,
    email: user.email,
    token: `mock_token_${user.id}`,
  }

  localStorage.setItem(AUTH_KEY, JSON.stringify(authUser))

  return checkSuccess(authUser, true)
}

export async function registerUserApi(
  email: string,
  password: string,
  profile: Partial<User>,
): Promise<AuthUser> {

  const createdAt = new Date().toISOString()

  const newUser: Partial<User> = {
    id: profile.id,
    name: profile.name ?? '',
    email,
    password,
    gender: profile.gender ?? 'male',
    birthDate: profile.birthDate ?? '',
    city: profile.city ?? '',
    about: profile.about ?? '',
    avatarUrl: profile.avatarUrl ?? null,
    likesCount: 0,
    likedUserIds: [],
    learn: profile.learn ?? [],
    createdAt,
  }

  saveUser(newUser)

  const authUser: AuthUser = {
    id: newUser.id || '',
    name: newUser.name || '',
    email: newUser.email || '',
    token: `mock_token_${newUser.id}`,
  }

  localStorage.setItem(AUTH_KEY, JSON.stringify(authUser))

  return checkSuccess(authUser, true);
}

export async function getUserApi(): Promise<AuthUser | null> {
  const raw = localStorage.getItem(AUTH_KEY)
  if (!raw) return null
  return JSON.parse(raw) as AuthUser
}

export async function logoutApi(): Promise<void> {
  localStorage.removeItem(AUTH_KEY)
}

export async function toggleLikedUserApi(userId: string): Promise<string[]> {
  const authUser = await getUserApi()
  if (!authUser) {
    throw new Error('Пользователь не авторизован')
  }

  const localUsers = getCreatedUsers()
  const localIndex = localUsers.findIndex((u) => u.id === authUser.id)

  if (localIndex !== -1) {
    const me = localUsers[localIndex]
    const likedUserIds = me.likedUserIds ?? []

    const newLikedUserIds = likedUserIds.includes(userId)
      ? likedUserIds.filter((id) => id !== userId)
      : [...likedUserIds, userId]

    localUsers[localIndex] = { ...me, likedUserIds: newLikedUserIds }
    saveCreatedUsers(localUsers)

    return newLikedUserIds
  }

  const dbUsers = await fetchUsers()
  const dbIndex = dbUsers.findIndex((u) => u.id === authUser.id)

  if (dbIndex === -1) {
    throw new Error('Пользователь не найден')
  }

  const me = dbUsers[dbIndex]
  const likedUserIds = me.likedUserIds ?? []

  const newLikedUserIds = likedUserIds.includes(userId)
    ? likedUserIds.filter((id) => id !== userId)
    : [...likedUserIds, userId]

  dbUsers[dbIndex] = { ...me, likedUserIds: newLikedUserIds }
  saveCreatedUsers([{ ...me, likedUserIds: newLikedUserIds }])

  return newLikedUserIds
}

export async function updateUserApi(updates: Partial<User>): Promise<User> {
  const authUser = await getUserApi()
  if (!authUser) {
    throw new Error('Пользователь не авторизован')
  }

  const users = getCreatedUsers()
  const index = users.findIndex((u) => u.id === authUser.id)

  if (index === -1) {
    throw new Error('Пользователь не найден')
  }

  const updatedUser = { ...users[index], ...updates }
  users[index] = updatedUser
  saveCreatedUsers(users)

  const updatedAuthUser: AuthUser = {
    ...authUser,
    name: updatedUser.name,
    email: updatedUser.email,
  }
  localStorage.setItem(AUTH_KEY, JSON.stringify(updatedAuthUser))

  return updatedUser
}

export async function addExchangeProposalApi(proposal: string): Promise<string[]> {
  const authUser = await getUserApi()
  if (!authUser) {
    throw new Error('Пользователь не авторизован')
  }

  const users = getCreatedUsers()
  const index = users.findIndex((u) => u.id === authUser.id)

  if (index === -1) {
    throw new Error('Пользователь не найден')
  }

  const me = users[index]
  const existing = me.exchangeProposal ?? []

  if (existing.includes(proposal)) {
    return existing
  }

  const updated = [...existing, proposal]
  users[index] = { ...me, exchangeProposal: updated }
  saveCreatedUsers(users)

  return updated
}