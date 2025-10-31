import type { User, UserRole } from '@/types'

// Default users
export const DEFAULT_USERS: User[] = [
  {
    id: '1',
    email: 'admin@gmail.com',
    password: 'admin123',
    name: 'Admin User',
    role: 'admin',
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    email: 'staff@gmail.com',
    password: 'staff123',
    name: 'Staff User',
    role: 'staff',
    createdAt: new Date().toISOString()
  }
]

export function getUsers(): User[] {
  const stored = localStorage.getItem('users')
  if (stored) {
    return JSON.parse(stored)
  }
  localStorage.setItem('users', JSON.stringify(DEFAULT_USERS))
  return DEFAULT_USERS
}

export function saveUsers(users: User[]): void {
  localStorage.setItem('users', JSON.stringify(users))
}

export function getUserByEmail(email: string): User | null {
  const users = getUsers()
  return users.find(u => u.email === email) || null
}

export function getUserById(id: string): User | null {
  const users = getUsers()
  return users.find(u => u.id === id) || null
}

export function createUser(email: string, password: string, name: string, role: UserRole = 'client'): User {
  const users = getUsers()
  const newUser: User = {
    id: Date.now().toString(),
    email,
    password,
    name,
    role,
    createdAt: new Date().toISOString()
  }
  users.push(newUser)
  saveUsers(users)
  return newUser
}

export function authenticateUser(email: string, password: string): User | null {
  const user = getUserByEmail(email)
  if (user && user.password === password) {
    return user
  }
  return null
}

export function getCurrentUser(): User | null {
  const userId = localStorage.getItem('currentUserId')
  if (!userId) return null
  const users = getUsers()
  return users.find(u => u.id === userId) || null
}

export function setCurrentUser(user: User | null): void {
  if (user) {
    localStorage.setItem('currentUserId', user.id)
  } else {
    localStorage.removeItem('currentUserId')
  }
}

