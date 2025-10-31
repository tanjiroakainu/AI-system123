<template>
  <div class="min-h-screen bg-gradient-to-br from-halloween-green-50 via-candy-green-light/20 to-halloween-green-100 flex flex-col">
    <nav class="bg-white/90 backdrop-blur-md shadow-lg sticky top-0 z-50 border-b-2 border-candy-green-DEFAULT/30">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col lg:flex-row justify-between h-auto lg:h-16 py-3 lg:py-0 gap-3 lg:gap-0">
          <div class="flex flex-col lg:flex-row items-start lg:items-center gap-3 lg:gap-8">
            <router-link 
              to="/dashboard" 
              class="text-lg sm:text-xl font-bold text-gradient-green hover:scale-105 transition-transform animate-pulse-slow"
            >
              🎃 Room Management
            </router-link>
            <div class="flex flex-wrap gap-2 lg:gap-4">
              <router-link
                v-for="item in navigation"
                :key="item.path"
                :to="item.path"
                class="px-3 py-2 text-xs sm:text-sm font-medium text-gray-700 hover:text-halloween-green-600 rounded-lg hover:bg-halloween-green-100 transition-all duration-300 transform hover:scale-110"
                :active-class="'text-halloween-green-600 bg-candy-green-light border-b-2 border-halloween-green-500'"
              >
                {{ item.name }}
              </router-link>
            </div>
          </div>
          <div class="flex flex-wrap items-center gap-2 sm:gap-4 justify-start lg:justify-end">
            <span class="text-xs sm:text-sm text-gray-700 font-medium">{{ authStore.user?.name }}</span>
            <span class="px-2 sm:px-3 py-1 text-xs bg-gradient-to-r from-candy-green-DEFAULT to-halloween-green-400 text-white font-bold rounded-full animate-pulse-slow shadow-md">
              {{ authStore.user?.role }}
            </span>
            <button
              @click="handleLogout"
              class="px-3 sm:px-4 py-2 text-xs sm:text-sm text-white bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 rounded-lg font-semibold shadow-md hover:shadow-lg transform hover:scale-105 active:scale-95 transition-all duration-300"
            >
              🚪 Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
    <main class="max-w-7xl mx-auto py-4 sm:py-6 px-4 sm:px-6 lg:px-8 min-h-[calc(100vh-8rem)]">
      <router-view />
    </main>
    
    <!-- Footer with Developer Credit -->
    <footer class="border-t border-halloween-green-200 bg-white/50 backdrop-blur-sm mt-auto">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div class="text-center">
          <p class="text-xs sm:text-sm text-gray-600">
            Developed by <span class="font-bold text-halloween-green-600">Raminder Jangao</span>
          </p>
          <p class="text-xs text-gray-400 mt-1">
            © 2025 Room Management System. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const navigation = computed(() => {
  const role = authStore.user?.role
  if (role === 'admin') {
    return [
      { name: 'Dashboard', path: '/admin/dashboard' },
      { name: 'Users', path: '/admin/users' },
      { name: 'Rooms', path: '/admin/rooms' },
      { name: 'Categories', path: '/admin/categories' },
      { name: 'Reservations', path: '/admin/reservations' },
      { name: 'Chat', path: '/admin/chat' }
    ]
  } else if (role === 'staff') {
    return [
      { name: 'Dashboard', path: '/staff/dashboard' },
      { name: 'Rooms', path: '/staff/rooms' },
      { name: 'Chat', path: '/staff/chat' }
    ]
  } else {
    return [
      { name: 'Dashboard', path: '/client/dashboard' },
      { name: 'Rooms', path: '/client/rooms' },
      { name: 'Reservations', path: '/client/reservations' },
      { name: 'Payment', path: '/client/payment' },
      { name: 'Chat', path: '/client/chat' }
    ]
  }
})

function handleLogout() {
  authStore.logout()
  router.push('/login')
}
</script>

