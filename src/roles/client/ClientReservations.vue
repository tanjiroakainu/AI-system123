<template>
  <div class="px-4 py-6">
    <h1 class="text-3xl font-bold text-gray-900 mb-6">My Reservation History</h1>
    
    <div v-if="reservations.length === 0" class="bg-white rounded-lg shadow p-8 text-center">
      <p class="text-gray-500 text-lg">You have no reservations yet.</p>
      <router-link
        to="/client/rooms"
        class="btn-playful mt-4 inline-block px-6 py-2 rounded-md"
      >
        Browse Rooms
      </router-link>
    </div>

    <div v-else class="space-y-4">
      <div
        v-for="reservation in reservations"
        :key="reservation.id"
        class="bg-white rounded-lg shadow p-6 hover:shadow-lg transition"
      >
        <div class="flex justify-between items-start mb-4">
          <div>
            <h3 class="text-xl font-bold text-gray-900">Room {{ getRoomNumber(reservation.roomId) }}</h3>
            <p class="text-sm text-gray-600">{{ getRoomType(reservation.roomId) }}</p>
          </div>
          <span
            :class="{
              'bg-yellow-100 text-yellow-800': reservation.status === 'pending',
              'bg-green-100 text-green-800': reservation.status === 'confirmed',
              'bg-red-100 text-red-800': reservation.status === 'cancelled'
            }"
            class="px-3 py-1 text-sm font-semibold rounded-full"
          >
            {{ reservation.status }}
          </span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <p class="text-sm text-gray-600">Check-in</p>
            <p class="font-semibold text-gray-900">{{ formatDate(reservation.checkIn) }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-600">Check-out</p>
            <p class="font-semibold text-gray-900">{{ formatDate(reservation.checkOut) }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-600">Total Price</p>
            <p class="font-semibold text-blue-600 text-lg">₱{{ reservation.totalPrice }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-600">Payment Method</p>
            <p class="font-semibold text-gray-900 capitalize">{{ reservation.paymentMethod || 'N/A' }}</p>
          </div>
        </div>

        <div class="flex justify-between items-center pt-4 border-t border-gray-200">
          <div>
            <p class="text-sm text-gray-600">Payment Status</p>
            <span
              :class="{
                'bg-red-100 text-red-800': reservation.paymentStatus === 'unpaid',
                'bg-green-100 text-green-800': reservation.paymentStatus === 'paid'
              }"
              class="px-3 py-1 text-sm font-semibold rounded-full"
            >
              {{ reservation.paymentStatus || 'unpaid' }}
            </span>
          </div>
          <p class="text-xs text-gray-500">Created: {{ formatDate(reservation.createdAt) }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { getUserReservations } from '@/utils/reservations'
import { getRooms, getRoomById } from '@/utils/rooms'
import type { Reservation, Room } from '@/types'

const authStore = useAuthStore()
const reservations = ref<Reservation[]>([])
const rooms = ref<Room[]>([])

function loadReservations() {
  if (authStore.user) {
    reservations.value = getUserReservations(authStore.user.id)
  }
}

function loadRooms() {
  rooms.value = getRooms()
}

function getRoomNumber(roomId: string): string {
  const room = getRoomById(roomId)
  return room?.number || 'N/A'
}

function getRoomType(roomId: string): string {
  const room = getRoomById(roomId)
  return room?.type || 'N/A'
}

function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}

onMounted(() => {
  loadReservations()
  loadRooms()
})
</script>

