import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { User } from '@/types'
import { authenticateUser, getCurrentUser, setCurrentUser, createUser, getUsers } from '@/utils/auth'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(getCurrentUser())
  const isLoading = ref(false)

  const isAuthenticated = computed(() => user.value !== null)
  const isAdmin = computed(() => user.value?.role === 'admin')
  const isStaff = computed(() => user.value?.role === 'staff')
  const isClient = computed(() => user.value?.role === 'client')

  function login(email: string, password: string): boolean {
    isLoading.value = true
    const authenticatedUser = authenticateUser(email, password)
    if (authenticatedUser) {
      user.value = authenticatedUser
      setCurrentUser(authenticatedUser)
      isLoading.value = false
      return true
    }
    isLoading.value = false
    return false
  }

  function register(email: string, password: string, name: string): boolean {
    isLoading.value = true
    const existingUser = getUsers().find(u => u.email === email)
    if (existingUser) {
      isLoading.value = false
      return false
    }
    const newUser = createUser(email, password, name, 'client')
    user.value = newUser
    setCurrentUser(newUser)
    isLoading.value = false
    return true
  }

  function logout(): void {
    user.value = null
    setCurrentUser(null)
  }

  function checkAuth(): void {
    user.value = getCurrentUser()
  }

  return {
    user,
    isLoading,
    isAuthenticated,
    isAdmin,
    isStaff,
    isClient,
    login,
    register,
    logout,
    checkAuth
  }
})

