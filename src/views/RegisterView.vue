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
        <h2 class="text-responsive-lg font-bold text-gradient-green mb-2">🎉 Register (Client Only)</h2>
        <p class="text-sm text-gray-600">Join us and start booking rooms!</p>
      </div>
      <form @submit.prevent="handleRegister" class="space-y-4 animate-fade-in">
        <div class="space-y-2">
          <label class="block text-sm font-semibold text-gray-700 mb-1">👤 Name</label>
          <input
            v-model="name"
            type="text"
            required
            class="input-playful"
            placeholder="Enter your name"
          />
        </div>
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
        <div v-if="success" class="text-halloween-green-600 text-sm bg-halloween-green-50 p-3 rounded-lg border border-halloween-green-200 animate-pulse">
          ✨ {{ success }}
        </div>
        <button
          type="submit"
          :disabled="authStore.isLoading"
          class="btn-playful w-full text-base sm:text-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {{ authStore.isLoading ? '✨ Registering...' : '🎃 Register' }}
        </button>
      </form>
      <p class="mt-6 text-center text-sm text-gray-600">
        Already have an account?
        <router-link to="/login" class="text-halloween-green-600 hover:text-halloween-green-800 font-semibold hover:underline transition-all">
          Login
        </router-link>
      </p>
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

const name = ref('')
const email = ref('')
const password = ref('')
const error = ref('')
const success = ref('')

function handleRegister() {
  error.value = ''
  success.value = ''
  const registered = authStore.register(email.value, password.value, name.value)
  if (registered) {
    success.value = 'Registration successful! Redirecting...'
    setTimeout(() => {
      router.push('/client/dashboard')
    }, 1000)
  } else {
    error.value = 'Email already exists'
  }
}
</script>

