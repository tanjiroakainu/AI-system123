<template>
  <div class="px-4 py-4 sm:py-6">
    <h1 class="text-2xl sm:text-3xl md:text-4xl font-bold text-gradient-green mb-4 sm:mb-6 animate-fade-in">
      🧙‍♂️ Admin Dashboard
    </h1>
    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
      <div class="card-playful animate-scale-in">
        <h3 class="text-sm sm:text-base font-semibold text-gray-700 mb-2">👥 Total Users</h3>
        <p class="text-2xl sm:text-3xl font-bold text-halloween-green-600 animate-pulse-slow">{{ totalUsers }}</p>
      </div>
      <div class="card-playful animate-scale-in" style="animation-delay: 0.1s">
        <h3 class="text-sm sm:text-base font-semibold text-gray-700 mb-2">🏠 Total Rooms</h3>
        <p class="text-2xl sm:text-3xl font-bold text-candy-green-dark animate-pulse-slow">{{ totalRooms }}</p>
      </div>
      <div class="card-playful animate-scale-in" style="animation-delay: 0.2s">
        <h3 class="text-sm sm:text-base font-semibold text-gray-700 mb-2">✨ Available Rooms</h3>
        <p class="text-2xl sm:text-3xl font-bold text-halloween-green-500 animate-pulse-slow">{{ availableRooms }}</p>
      </div>
    </div>
    
    <!-- Recent Rooms -->
    <div class="card-playful mb-6 sm:mb-8 animate-fade-in">
      <h2 class="text-lg sm:text-xl font-semibold mb-4 text-gradient-green">🏡 Recent Rooms</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div
          v-for="room in recentRooms"
          :key="room.id"
          class="border-2 border-halloween-green-200 rounded-xl p-4 hover:border-candy-green-DEFAULT hover:shadow-xl hover:shadow-halloween-green-500/30 transform hover:-translate-y-1 hover:scale-105 transition-all duration-300 cursor-pointer"
        >
          <div v-if="getRoomImages(room).length > 0" class="mb-3 overflow-hidden rounded-lg">
            <img :src="getRoomImages(room)[0]" :alt="`Room ${room.number}`" class="w-full h-32 object-cover rounded-lg transform hover:scale-110 transition-transform duration-300" />
          </div>
          <h3 class="font-bold text-gray-900 text-sm sm:text-base">Room {{ room.number }}</h3>
          <p class="text-xs sm:text-sm text-gray-600">{{ room.type }}</p>
          <p class="text-xs sm:text-sm font-semibold text-halloween-green-600 mt-1">₱{{ room.price }}/night</p>
        </div>
      </div>
    </div>

    <!-- System Charts -->
    <div class="card-playful mb-6 sm:mb-8 animate-fade-in">
      <h2 class="text-lg sm:text-xl font-semibold mb-4 text-gradient-green">📊 System Charts</h2>
      <SystemCharts />
    </div>

    <!-- User Reports -->
    <div class="card-playful mb-6 sm:mb-8 animate-fade-in">
      <h2 class="text-lg sm:text-xl font-semibold mb-4 text-gradient-green">📈 User Reports & Analytics</h2>
      <UserReports />
    </div>

    <div class="card-playful animate-fade-in">
      <h2 class="text-lg sm:text-xl font-semibold mb-4 text-gradient-green">⚡ Quick Actions</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <router-link
          to="/admin/users"
          class="p-4 border-2 border-halloween-green-200 rounded-xl hover:bg-gradient-to-r hover:from-candy-green-light hover:to-halloween-green-100 hover:border-candy-green-DEFAULT transform hover:scale-105 transition-all duration-300"
        >
          <h3 class="font-semibold text-gray-900 text-sm sm:text-base mb-1">👥 Manage Users</h3>
          <p class="text-xs sm:text-sm text-gray-600">Add staff, view all users</p>
        </router-link>
        <router-link
          to="/admin/rooms"
          class="p-4 border-2 border-halloween-green-200 rounded-xl hover:bg-gradient-to-r hover:from-candy-green-light hover:to-halloween-green-100 hover:border-candy-green-DEFAULT transform hover:scale-105 transition-all duration-300"
        >
          <h3 class="font-semibold text-gray-900 text-sm sm:text-base mb-1">🏠 Manage Rooms</h3>
          <p class="text-xs sm:text-sm text-gray-600">Add, edit, delete rooms</p>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { getUsers } from '@/utils/auth'
import { getRooms } from '@/utils/rooms'
import SystemCharts from '@/components/SystemCharts.vue'
import UserReports from '@/components/UserReports.vue'
import type { Room } from '@/types'

const totalUsers = computed(() => getUsers().length)
const totalRooms = computed(() => getRooms().length)
const availableRooms = computed(() => getRooms().filter(r => r.status === 'available').length)
const recentRooms = computed(() => getRooms().slice(0, 6))

function getRoomImages(room: Room): string[] {
  if (room.images && room.images.length > 0) {
    return room.images
  }
  if (room.image) {
    return [room.image]
  }
  return []
}
</script>

