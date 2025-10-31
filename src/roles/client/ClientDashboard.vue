<template>
  <div class="px-4 py-4 sm:py-6">
    <h1 class="text-2xl sm:text-3xl md:text-4xl font-bold text-gradient-green mb-4 sm:mb-6 animate-fade-in">
      🎃 Client Dashboard
    </h1>
    <div class="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6 mb-6 sm:mb-8">
      <div class="card-playful animate-scale-in">
        <h3 class="text-xs sm:text-sm font-semibold text-gray-700 mb-2">✨ Available</h3>
        <p class="text-xl sm:text-2xl md:text-3xl font-bold text-halloween-green-600 animate-pulse-slow">{{ availableRooms }}</p>
      </div>
      <div class="card-playful animate-scale-in" style="animation-delay: 0.1s">
        <h3 class="text-xs sm:text-sm font-semibold text-gray-700 mb-2">🚫 Occupied</h3>
        <p class="text-xl sm:text-2xl md:text-3xl font-bold text-red-500 animate-pulse-slow">{{ occupiedRooms }}</p>
      </div>
      <div class="card-playful animate-scale-in" style="animation-delay: 0.2s">
        <h3 class="text-xs sm:text-sm font-semibold text-gray-700 mb-2">📌 Reserved</h3>
        <p class="text-xl sm:text-2xl md:text-3xl font-bold text-candy-green-dark animate-pulse-slow">{{ reservedRooms }}</p>
      </div>
      <div class="card-playful animate-scale-in" style="animation-delay: 0.3s">
        <h3 class="text-xs sm:text-sm font-semibold text-gray-700 mb-2">🎫 My Reservations</h3>
        <p class="text-xl sm:text-2xl md:text-3xl font-bold text-halloween-green-500 animate-pulse-slow">{{ myReservations }}</p>
      </div>
    </div>
    <div class="card-playful animate-fade-in">
      <h2 class="text-lg sm:text-xl font-semibold mb-4 text-gradient-green">⚡ Quick Actions</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        <router-link
          to="/client/rooms"
          class="p-4 border-2 border-halloween-green-200 rounded-xl hover:bg-gradient-to-r hover:from-candy-green-light hover:to-halloween-green-100 hover:border-candy-green-DEFAULT transform hover:scale-105 transition-all duration-300"
        >
          <h3 class="font-semibold text-gray-900 text-sm sm:text-base mb-1">🏠 Browse Rooms</h3>
          <p class="text-xs sm:text-sm text-gray-600">View and book available rooms</p>
        </router-link>
        <router-link
          to="/client/reservations"
          class="p-4 border-2 border-halloween-green-200 rounded-xl hover:bg-gradient-to-r hover:from-candy-green-light hover:to-halloween-green-100 hover:border-candy-green-DEFAULT transform hover:scale-105 transition-all duration-300"
        >
          <h3 class="font-semibold text-gray-900 text-sm sm:text-base mb-1">🎫 My Reservations</h3>
          <p class="text-xs sm:text-sm text-gray-600">View reservation history</p>
        </router-link>
        <router-link
          to="/client/payment"
          class="p-4 border-2 border-halloween-green-200 rounded-xl hover:bg-gradient-to-r hover:from-candy-green-light hover:to-halloween-green-100 hover:border-candy-green-DEFAULT transform hover:scale-105 transition-all duration-300"
        >
          <h3 class="font-semibold text-gray-900 text-sm sm:text-base mb-1">💳 Payment Settings</h3>
          <p class="text-xs sm:text-sm text-gray-600">Manage payment methods</p>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { getRooms } from '@/utils/rooms'
import { getUserReservations } from '@/utils/reservations'

const authStore = useAuthStore()
const rooms = computed(() => getRooms())
const availableRooms = computed(() => rooms.value.filter(r => r.status === 'available').length)
const occupiedRooms = computed(() => rooms.value.filter(r => r.status === 'occupied').length)
const reservedRooms = computed(() => rooms.value.filter(r => r.status === 'reserved').length)
const myReservations = computed(() => {
  if (!authStore.user) return 0
  return getUserReservations(authStore.user.id).length
})
</script>

