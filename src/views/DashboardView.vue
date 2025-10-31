<template>
  <div class="min-h-screen bg-gray-100">
    <div class="flex items-center justify-center min-h-screen">
      <div class="text-center">
        <h1 class="text-2xl font-bold mb-4">Redirecting to your dashboard...</h1>
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

onMounted(() => {
  const role = authStore.user?.role
  if (role === 'admin') {
    router.push('/admin/dashboard')
  } else if (role === 'staff') {
    router.push('/staff/dashboard')
  } else {
    router.push('/client/dashboard')
  }
})
</script>

