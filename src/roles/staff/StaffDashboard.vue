<template>
  <div class="px-4 py-6">
    <h1 class="text-3xl font-bold text-gray-900 mb-6">Staff Dashboard</h1>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div class="bg-white rounded-lg shadow p-6">
        <h3 class="text-lg font-semibold text-gray-700 mb-2">Total Rooms</h3>
        <p class="text-3xl font-bold text-blue-600">{{ totalRooms }}</p>
      </div>
      <div class="bg-white rounded-lg shadow p-6">
        <h3 class="text-lg font-semibold text-gray-700 mb-2">Available Rooms</h3>
        <p class="text-3xl font-bold text-green-600">{{ availableRooms }}</p>
      </div>
      <div class="bg-white rounded-lg shadow p-6">
        <h3 class="text-lg font-semibold text-gray-700 mb-2">Occupied Rooms</h3>
        <p class="text-3xl font-bold text-red-600">{{ occupiedRooms }}</p>
      </div>
    </div>
    <div class="bg-white rounded-lg shadow p-6">
      <h2 class="text-xl font-semibold mb-4">Quick Actions</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <router-link
          to="/staff/rooms"
          class="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition"
        >
          <h3 class="font-semibold text-gray-900">Manage Rooms</h3>
          <p class="text-sm text-gray-600">View and update room status</p>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { getRooms } from '@/utils/rooms'

const totalRooms = computed(() => getRooms().length)
const availableRooms = computed(() => getRooms().filter(r => r.status === 'available').length)
const occupiedRooms = computed(() => getRooms().filter(r => r.status === 'occupied').length)
</script>

