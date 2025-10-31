<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-halloween-green-50 via-candy-green-light/30 to-halloween-green-100 p-4 sm:p-6 lg:p-8 relative pb-16">
    <div class="max-w-md w-full card-playful animate-scale-in">
      <div class="flex justify-between items-center mb-6 animate-slide-in">
        <router-link
          to="/"
          class="text-halloween-green-600 hover:text-halloween-green-800 flex items-center space-x-1 group transition-all duration-300 hover:scale-110"
        >
          <svg class="w-5 h-5 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span class="text-sm font-medium">Back to Home</span>
        </router-link>
      </div>
      <div class="text-center mb-6 animate-fade-in">
        <h2 class="text-responsive-lg font-bold text-gradient-green mb-2">🧙‍♂️ Login</h2>
        <p class="text-sm text-gray-600">Enter your credentials to access the system</p>
      </div>
      <form @submit.prevent="handleLogin" class="space-y-4 animate-fade-in">
        <div class="space-y-2">
          <label class="block text-sm font-semibold text-gray-700 mb-1">📧 Email</label>
          <input
            v-model="email"
            type="email"
            required
            class="input-playful"
            placeholder="Enter your email"
          />
        </div>
        <div class="space-y-2">
          <label class="block text-sm font-semibold text-gray-700 mb-1">🔐 Password</label>
          <input
            v-model="password"
            type="password"
            required
            class="input-playful"
            placeholder="Enter your password"
          />
        </div>
        <div v-if="error" class="text-red-500 text-sm animate-shake bg-red-50 p-3 rounded-lg border border-red-200">
          ⚠️ {{ error }}
        </div>
        <button
          type="submit"
          :disabled="authStore.isLoading"
          class="btn-playful w-full text-base sm:text-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {{ authStore.isLoading ? '✨ Logging in...' : '🎃 Login' }}
        </button>
      </form>
      <p class="mt-6 text-center text-sm text-gray-600">
        Don't have an account?
        <router-link to="/register" class="text-halloween-green-600 hover:text-halloween-green-800 font-semibold hover:underline transition-all">
          Register
        </router-link>
      </p>
      <div class="mt-6 p-4 bg-gradient-to-r from-candy-green-light/30 to-halloween-green-100 rounded-lg border-2 border-candy-green-DEFAULT/30 animate-pulse-slow">
        <p class="font-bold text-halloween-green-800 mb-2 text-sm">🎁 Default Accounts:</p>
        <div class="text-xs text-gray-700 space-y-1">
          <p class="flex items-center gap-2"><span class="font-semibold">Admin:</span> admin@gmail.com / admin123</p>
          <p class="flex items-center gap-2"><span class="font-semibold">Staff:</span> staff@gmail.com / staff123</p>
        </div>
      </div>
    </div>
    <!-- Footer with Developer Credit -->
    <footer class="absolute bottom-0 left-0 right-0 py-3 text-center">
      <p class="text-xs text-gray-500">
        Developed by <span class="font-bold text-halloween-green-600">Raminder Jangao</span>
      </p>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const email = ref('')
const password = ref('')
const error = ref('')

function handleLogin() {
  error.value = ''
  const success = authStore.login(email.value, password.value)
  if (success) {
    const role = authStore.user?.role
    if (role === 'admin') {
      router.push('/admin/dashboard')
    } else if (role === 'staff') {
      router.push('/staff/dashboard')
    } else {
      router.push('/client/dashboard')
    }
  } else {
    error.value = 'Invalid email or password'
  }
}
</script>

