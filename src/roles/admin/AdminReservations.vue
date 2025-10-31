<template>
  <div class="px-4 py-6">
    <h1 class="text-2xl sm:text-3xl md:text-4xl font-bold text-gradient-green mb-4 sm:mb-6">🎫 Reservation Management</h1>

    <!-- Filters -->
    <div class="bg-white rounded-lg shadow p-4 mb-6">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Status</label>
          <select
            v-model="filters.status"
            class="input-playful w-full text-sm sm:text-base"
          >
            <option value="">All Status</option>
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Payment Status</label>
          <select
            v-model="filters.paymentStatus"
            class="input-playful w-full text-sm sm:text-base"
          >
            <option value="">All</option>
            <option value="paid">Paid</option>
            <option value="unpaid">Unpaid</option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Payment Method</label>
          <select
            v-model="filters.paymentMethod"
            class="input-playful w-full text-sm sm:text-base"
          >
            <option value="">All Methods</option>
            <option value="gcash">GCash</option>
            <option value="cash">Cash</option>
          </select>
        </div>
        <div class="flex items-end">
          <button
            @click="clearFilters"
            class="w-full bg-gray-300 text-gray-700 py-2 rounded-md hover:bg-gray-400"
          >
            Clear Filters
          </button>
        </div>
      </div>
    </div>

    <!-- Reservations List -->
    <div v-if="filteredReservations.length === 0" class="bg-white rounded-lg shadow p-8 text-center">
      <p class="text-gray-500 text-lg">No reservations found.</p>
    </div>

    <div v-else class="space-y-4">
      <div
        v-for="reservation in filteredReservations"
        :key="reservation.id"
        class="bg-white rounded-lg shadow p-6 hover:shadow-lg transition"
      >
        <div class="flex justify-between items-start mb-4">
          <div class="flex-1">
            <h3 class="text-xl font-bold text-gray-900">Room {{ getRoomNumber(reservation.roomId) }}</h3>
            <p class="text-sm text-gray-600">{{ getUserName(reservation.userId) }} • {{ getRoomType(reservation.roomId) }}</p>
          </div>
          <div class="flex gap-2">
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
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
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
        </div>

        <div class="flex justify-between items-center pt-4 border-t border-gray-200">
          <div class="flex gap-2">
            <p class="text-sm text-gray-600">Payment Method:</p>
            <p class="font-semibold text-gray-900 capitalize">{{ reservation.paymentMethod || 'N/A' }}</p>
          </div>
          <div class="flex gap-2">
            <select
              :value="reservation.status"
              @change="updateReservationStatus(reservation.id, ($event.target as HTMLSelectElement).value as Reservation['status'], reservation.paymentStatus || 'unpaid')"
              class="input-playful px-3 py-2 text-sm"
            >
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <select
              :value="reservation.paymentStatus || 'unpaid'"
              @change="updateReservationPaymentStatus(reservation.id, ($event.target as HTMLSelectElement).value)"
              class="input-playful px-3 py-2 text-sm"
            >
              <option value="unpaid">Unpaid</option>
              <option value="paid">Paid</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { getReservations, updateReservation } from '@/utils/reservations'
import { getRooms, getRoomById, updateRoom } from '@/utils/rooms'
import { getUserById } from '@/utils/auth'
import type { Reservation, Room } from '@/types'

const reservations = ref<Reservation[]>([])
const rooms = ref<Room[]>([])

const filters = ref({
  status: '',
  paymentStatus: '',
  paymentMethod: ''
})

const filteredReservations = computed(() => {
  return reservations.value
    .filter(r => !filters.value.status || r.status === filters.value.status)
    .filter(r => !filters.value.paymentStatus || r.paymentStatus === filters.value.paymentStatus)
    .filter(r => !filters.value.paymentMethod || r.paymentMethod === filters.value.paymentMethod)
})

function loadReservations() {
  reservations.value = getReservations()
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

function getUserName(userId: string): string {
  const user = getUserById(userId)
  return user?.name || 'Unknown User'
}

function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}

function updateReservationStatus(id: string, status: Reservation['status'], paymentStatus: string) {
  updateReservation(id, { status, paymentStatus: paymentStatus as 'paid' | 'unpaid' })
  
  // If confirmed, keep room as reserved. If cancelled, set room back to available
  const reservation = reservations.value.find(r => r.id === id)
  if (reservation) {
    if (status === 'cancelled') {
      updateRoom(reservation.roomId, { status: 'available' })
    } else if (status === 'confirmed') {
      updateRoom(reservation.roomId, { status: 'reserved' })
    }
  }
  
  loadReservations()
  loadRooms()
}

function updateReservationPaymentStatus(id: string, paymentStatus: string) {
  updateReservation(id, { paymentStatus: paymentStatus as 'paid' | 'unpaid' })
  loadReservations()
}

function clearFilters() {
  filters.value = {
    status: '',
    paymentStatus: '',
    paymentMethod: ''
  }
}

onMounted(() => {
  loadReservations()
  loadRooms()
})
</script>

