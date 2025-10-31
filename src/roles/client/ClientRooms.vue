<template>
  <div class="px-4 py-6">
    <h1 class="text-3xl font-bold text-gray-900 mb-6">Available Rooms</h1>

    <!-- Filter Section -->
    <div class="bg-white rounded-lg shadow p-4 mb-6">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Category</label>
          <select
            v-model="filters.categoryId"
            class="input-playful w-full text-sm sm:text-base"
          >
            <option value="">All Categories</option>
            <option v-for="cat in categories" :key="cat.id" :value="cat.id">
              {{ cat.name }}
            </option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Room Type</label>
          <select
            v-model="filters.type"
            class="input-playful w-full text-sm sm:text-base"
          >
            <option value="">All Types</option>
            <option value="Standard">Standard</option>
            <option value="Deluxe">Deluxe</option>
            <option value="Suite">Suite</option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Max Price</label>
          <input
            v-model.number="filters.maxPrice"
            type="number"
            placeholder="No limit"
            class="input-playful w-full text-sm sm:text-base"
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Capacity</label>
          <input
            v-model.number="filters.minCapacity"
            type="number"
            placeholder="Minimum guests"
            class="input-playful w-full text-sm sm:text-base"
          />
        </div>
      </div>
    </div>

    <!-- Rooms Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="room in filteredRooms"
        :key="room.id"
        class="bg-white rounded-lg shadow hover:shadow-lg transition p-6"
      >
        <div class="mb-4 relative">
          <div v-if="getRoomImages(room).length > 0" class="relative">
            <img :src="getRoomImages(room)[0]" :alt="`Room ${room.number}`" class="w-full h-48 object-cover rounded-md border" />
            <!-- Photo Count Badge -->
            <div class="absolute top-2 left-2 bg-black bg-opacity-60 text-white px-2 py-1 rounded-md text-xs font-semibold z-10">
              📷 {{ getRoomImages(room).length }} Photo{{ getRoomImages(room).length > 1 ? 's' : '' }}
            </div>
          </div>
          <div v-else class="w-full h-48 bg-gray-200 rounded-md border flex items-center justify-center relative">
            <p class="text-gray-400 text-sm">No photo available</p>
          </div>
          <!-- View All Photos Button - Always visible when photos exist -->
          <button
            v-if="getRoomImages(room).length > 0"
            @click.prevent="viewRoomDetails(room)"
            type="button"
            class="absolute bottom-4 right-4 btn-playful px-4 py-2.5 rounded-lg text-sm font-bold shadow-2xl z-30 transition-all duration-200 hover:scale-110 border-2 border-white whitespace-nowrap"
            style="min-width: 160px;"
          >
            👁️ View All Photos
          </button>
        </div>
        
        <!-- Inserted Photos Preview -->
        <div v-if="getRoomImages(room).length > 1" class="mb-4">
          <p class="text-xs font-semibold text-gray-600 mb-2">Inserted Photos:</p>
          <div class="grid grid-cols-3 gap-2">
            <div
              v-for="(img, index) in getRoomImages(room).slice(0, 3)"
              :key="index"
              class="relative cursor-pointer group"
              @click="viewRoomDetails(room)"
            >
              <img
                :src="img"
                :alt="`Room ${room.number} - Photo ${index + 1}`"
                class="w-full h-20 object-cover rounded-md border border-gray-200 group-hover:border-blue-500 transition"
              />
              <div v-if="index === 2 && getRoomImages(room).length > 3" class="absolute inset-0 bg-black bg-opacity-50 rounded-md flex items-center justify-center">
                <span class="text-white text-xs font-bold">+{{ getRoomImages(room).length - 3 }}</span>
              </div>
            </div>
          </div>
        </div>
        <div class="flex justify-between items-start mb-4">
          <div>
            <h3 class="text-xl font-bold text-gray-900">Room {{ room.number }}</h3>
            <p class="text-sm text-gray-600">{{ room.type }} • Floor {{ room.floor }}</p>
            <span v-if="getCategoryName(room.categoryId)" class="text-xs text-blue-600 font-semibold">
              {{ getCategoryName(room.categoryId) }}
            </span>
          </div>
          <span class="px-2 py-1 bg-green-100 text-green-800 text-xs font-semibold rounded-full">
            Available
          </span>
        </div>
        <p class="text-gray-700 mb-2">{{ room.description }}</p>
        <p class="text-lg font-bold text-blue-600 mb-2">₱{{ room.price }}/night</p>
        <p class="text-sm text-gray-600 mb-4">Capacity: {{ room.capacity }} guests</p>
        <div class="flex flex-wrap gap-2 mb-4">
          <span
            v-for="amenity in room.amenities"
            :key="amenity"
            class="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
          >
            {{ amenity }}
          </span>
        </div>
        <button
          @click="openReservationModal(room)"
          class="btn-playful w-full py-2 rounded-md"
        >
          Make Reservation
        </button>
      </div>
    </div>
    <div v-if="filteredRooms.length === 0" class="text-center py-12 text-gray-500">
      No rooms available matching your criteria
    </div>

    <!-- Reservation Modal -->
    <div
      v-if="showReservationModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      @click.self="showReservationModal = false"
    >
      <div class="bg-white rounded-lg p-6 max-w-md w-full">
        <h2 class="text-xl font-bold mb-4">Make Reservation</h2>
        <form @submit.prevent="handleReservation" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Check-in Date</label>
            <input
              v-model="reservationForm.checkIn"
              type="date"
              required
              :min="new Date().toISOString().split('T')[0]"
              class="input-playful w-full text-sm sm:text-base"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Check-out Date</label>
            <input
              v-model="reservationForm.checkOut"
              type="date"
              required
              :min="reservationForm.checkIn || new Date().toISOString().split('T')[0]"
              class="input-playful w-full text-sm sm:text-base"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Payment Method</label>
            <select
              v-model="reservationForm.paymentMethod"
              class="input-playful w-full text-sm sm:text-base"
            >
              <option value="gcash">GCash</option>
              <option value="cash">Cash</option>
            </select>
          </div>
          <div v-if="selectedRoom" class="bg-gray-50 p-3 rounded">
            <p class="text-sm text-gray-600">Room: {{ selectedRoom.number }} - ₱{{ selectedRoom.price }}/night</p>
          </div>
          <div v-if="error" class="text-red-500 text-sm">{{ error }}</div>
          <div v-if="success" class="text-green-500 text-sm">{{ success }}</div>
          <div class="flex space-x-3">
            <button
              type="submit"
              class="btn-playful flex-1 py-2 rounded-md"
            >
              Confirm Reservation
            </button>
            <button
              type="button"
              @click="showReservationModal = false"
              class="flex-1 bg-gray-300 text-gray-700 py-2 rounded-md hover:bg-gray-400"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { getRooms, updateRoom } from '@/utils/rooms'
import { getCategories } from '@/utils/categories'
import { createReservation } from '@/utils/reservations'
import type { Room, Category } from '@/types'

const route = useRoute()

const router = useRouter()

const authStore = useAuthStore()
const rooms = ref<Room[]>([])
const categories = ref<Category[]>([])
const showReservationModal = ref(false)
const selectedRoom = ref<Room | null>(null)
const reservationForm = ref({
  checkIn: '',
  checkOut: '',
  paymentMethod: 'gcash' as 'gcash' | 'cash'
})
const error = ref('')
const success = ref('')

const filters = ref({
  type: '',
  maxPrice: null as number | null,
  minCapacity: null as number | null,
  categoryId: ''
})

const filteredRooms = computed(() => {
  return rooms.value
    .filter(r => r.status === 'available')
    .filter(r => !filters.value.type || r.type === filters.value.type)
    .filter(r => !filters.value.maxPrice || r.price <= filters.value.maxPrice)
    .filter(r => !filters.value.minCapacity || r.capacity >= filters.value.minCapacity)
    .filter(r => !filters.value.categoryId || r.categoryId === filters.value.categoryId)
})

function loadRooms() {
  rooms.value = getRooms()
}

function loadCategories() {
  categories.value = getCategories()
}

function getCategoryName(categoryId?: string): string {
  if (!categoryId) return ''
  const category = categories.value.find(c => c.id === categoryId)
  return category?.name || ''
}

function getRoomImages(room: Room): string[] {
  // Check for images array first (new format)
  if (room.images && Array.isArray(room.images) && room.images.length > 0) {
    const filtered = room.images.filter(img => img && typeof img === 'string' && img.trim().length > 0)
    if (filtered.length > 0) return filtered
  }
  // Fall back to single image (legacy format)
  if (room.image && typeof room.image === 'string' && room.image.trim().length > 0) {
    return [room.image]
  }
  return []
}

function viewRoomDetails(room: Room) {
  router.push({
    name: 'ClientRoomDetail',
    params: { id: room.id }
  })
}

function openReservationModal(room: Room) {
  if (!authStore.user) {
    error.value = 'Please login to make a reservation'
    return
  }
  selectedRoom.value = room
  showReservationModal.value = true
  error.value = ''
  success.value = ''
  reservationForm.value = {
    checkIn: '',
    checkOut: '',
    paymentMethod: 'gcash'
  }
}

function handleReservation() {
  if (!authStore.user || !selectedRoom.value) return

  error.value = ''
  success.value = ''

  if (!reservationForm.value.checkIn || !reservationForm.value.checkOut) {
    error.value = 'Please select check-in and check-out dates'
    return
  }

  const checkIn = new Date(reservationForm.value.checkIn)
  const checkOut = new Date(reservationForm.value.checkOut)

  if (checkOut <= checkIn) {
    error.value = 'Check-out date must be after check-in date'
    return
  }

  const nights = Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24))
  const totalPrice = selectedRoom.value.price * nights

  // Create reservation
  createReservation({
    roomId: selectedRoom.value.id,
    userId: authStore.user.id,
    checkIn: reservationForm.value.checkIn,
    checkOut: reservationForm.value.checkOut,
    status: 'pending',
    totalPrice,
    paymentMethod: reservationForm.value.paymentMethod,
    paymentStatus: 'unpaid'
  })

  // Update room status to reserved
  if (selectedRoom.value) {
    updateRoom(selectedRoom.value.id, { status: 'reserved' })
  }

  success.value = 'Reservation created successfully! Room is now reserved.'
  setTimeout(() => {
    showReservationModal.value = false
    loadRooms()
  }, 1500)
}

onMounted(() => {
  loadRooms()
  loadCategories()
  
  // Check if there's a reservation query parameter from room detail page
  const reservationRoomId = route.query.reservation as string
  if (reservationRoomId) {
    const room = rooms.value.find(r => r.id === reservationRoomId)
    if (room && room.status === 'available') {
      openReservationModal(room)
    }
  }
})
</script>

