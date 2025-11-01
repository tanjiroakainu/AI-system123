<template>
  <div class="min-h-screen bg-gray-100 py-6 px-4">
    <div class="max-w-6xl mx-auto">
      <!-- Back Button -->
      <button
        @click="$router.back()"
        class="mb-6 flex items-center text-blue-600 hover:text-blue-800"
      >
        <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Back
      </button>

      <!-- Room Detail Card -->
      <div class="bg-white rounded-lg shadow-lg overflow-hidden">
        <!-- Room Images Gallery -->
        <div class="relative">
          <div v-if="roomImages.length > 0" class="p-4 bg-gray-50">
            <h2 class="text-lg font-bold text-gray-900 mb-3">Room Photos ({{ roomImages.length }})</h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <div
                v-for="(img, index) in roomImages"
                :key="index"
                class="relative cursor-pointer group"
                @click="openFullSizeImage(img)"
              >
                <img
                  :src="img"
                  :alt="`Room ${room?.number} - Photo ${index + 1}`"
                  class="w-full h-48 sm:h-56 object-cover rounded-lg border-2 border-gray-200 group-hover:border-blue-500 transition"
                />
                <div class="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition rounded-lg flex items-center justify-center">
                  <span class="opacity-0 group-hover:opacity-100 text-white font-semibold bg-black bg-opacity-50 px-3 py-1 rounded transition">View Full Size</span>
                </div>
                <div class="absolute top-2 right-2 bg-black bg-opacity-60 text-white px-2 py-1 rounded-md text-xs font-semibold">
                  {{ index + 1 }}/{{ roomImages.length }}
                </div>
              </div>
            </div>
          </div>
          <div v-else class="w-full h-64 bg-gray-200 flex items-center justify-center">
            <p class="text-gray-400 text-lg">No photos available</p>
          </div>
        </div>

        <!-- Room Information -->
        <div class="p-6">
          <div class="flex justify-between items-start mb-4">
            <div>
              <h1 class="text-3xl font-bold text-gray-900 mb-2">
                Room {{ room?.number }}
              </h1>
              <p class="text-lg text-gray-600 mb-2">
                {{ room?.type }} • Floor {{ room?.floor }}
              </p>
              <span
                v-if="getCategoryName(room?.categoryId)"
                class="inline-block px-3 py-1 bg-blue-100 text-blue-800 text-sm font-semibold rounded-full"
              >
                {{ getCategoryName(room?.categoryId) }}
              </span>
            </div>
            <span
              :class="{
                'bg-green-100 text-green-800': room?.status === 'available',
                'bg-red-100 text-red-800': room?.status === 'occupied',
                'bg-yellow-100 text-yellow-800': room?.status === 'maintenance',
                'bg-blue-100 text-blue-800': room?.status === 'reserved'
              }"
              class="px-4 py-2 text-sm font-semibold rounded-full"
            >
              {{ room?.status }}
            </span>
          </div>

          <!-- Price -->
          <div class="mb-6">
            <p class="text-3xl font-bold text-blue-600 mb-2">
              ₱{{ room?.price }}/night
            </p>
            <p class="text-sm text-gray-600">Capacity: {{ room?.capacity }} guests</p>
          </div>

          <!-- Description -->
          <div class="mb-6">
            <h2 class="text-xl font-semibold text-gray-900 mb-3">Description</h2>
            <p class="text-gray-700 leading-relaxed whitespace-pre-line">
              {{ room?.description || 'No description available.' }}
            </p>
          </div>

          <!-- Amenities -->
          <div class="mb-6">
            <h2 class="text-xl font-semibold text-gray-900 mb-3">Amenities</h2>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="amenity in room?.amenities"
                :key="amenity"
                class="px-3 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg"
              >
                {{ amenity }}
              </span>
              <span v-if="!room?.amenities || room.amenities.length === 0" class="text-gray-500">
                No amenities listed
              </span>
            </div>
          </div>

          <!-- Room Details Grid -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 pt-6 border-t border-gray-200">
            <div>
              <h3 class="text-sm font-semibold text-gray-600 mb-1">Room Number</h3>
              <p class="text-lg font-bold text-gray-900">{{ room?.number }}</p>
            </div>
            <div>
              <h3 class="text-sm font-semibold text-gray-600 mb-1">Floor</h3>
              <p class="text-lg font-bold text-gray-900">Floor {{ room?.floor }}</p>
            </div>
            <div>
              <h3 class="text-sm font-semibold text-gray-600 mb-1">Type</h3>
              <p class="text-lg font-bold text-gray-900">{{ room?.type }}</p>
            </div>
          </div>

          <!-- Action Buttons -->
          <div v-if="userRole === 'client' && room?.status === 'available'" class="pt-6 border-t border-gray-200">
            <button
              @click="handleMakeReservation"
              class="btn-playful w-full py-3 rounded-md font-semibold text-lg"
            >
              Make Reservation
            </button>
          </div>
          <div v-if="userRole === 'admin'" class="pt-6 border-t border-gray-200">
            <button
              @click="handleEditRoom"
              class="btn-playful w-full py-3 rounded-md font-semibold text-lg"
            >
              Edit Room
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Full Size Image Modal -->
    <div
      v-if="fullSizeImage"
      class="fixed inset-0 bg-black bg-opacity-95 flex items-center justify-center z-50"
      @click="fullSizeImage = null"
    >
      <button
        @click="fullSizeImage = null"
        class="absolute top-4 right-4 text-white text-4xl hover:text-gray-300 z-10"
      >
        ×
      </button>
      <img
        :src="fullSizeImage"
        alt="Full size room photo"
        class="max-w-full max-h-full object-contain"
        @click.stop
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { getRoomById } from '@/utils/rooms'
import { getCategories } from '@/utils/categories'
import type { Room, Category } from '@/types'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()

const room = ref<Room | null>(null)
const categories = ref<Category[]>([])
const fullSizeImage = ref<string | null>(null)

const userRole = computed(() => authStore.user?.role)

const roomImages = computed(() => {
  if (!room.value) return []
  if (room.value.images && Array.isArray(room.value.images) && room.value.images.length > 0) {
    return room.value.images.filter(img => img && img.trim().length > 0)
  }
  if (room.value.image && room.value.image.trim().length > 0) {
    return [room.value.image]
  }
  return []
})

function loadRoom() {
  const roomId = route.params.id as string
  if (roomId) {
    const foundRoom = getRoomById(roomId)
    if (foundRoom) {
      room.value = foundRoom
    } else {
      router.back()
    }
  }
}

function loadCategories() {
  categories.value = getCategories()
}

function getCategoryName(categoryId?: string): string {
  if (!categoryId) return ''
  const category = categories.value.find(c => c.id === categoryId)
  return category?.name || ''
}

function openFullSizeImage(img: string) {
  fullSizeImage.value = img
}

function handleMakeReservation() {
  if (!room.value) return
  router.push({
    name: 'ClientRooms',
    query: { reservation: room.value.id }
  })
}

function handleEditRoom() {
  if (!room.value) return
  router.push({
    name: 'AdminRooms',
    query: { edit: room.value.id }
  })
}

onMounted(() => {
  loadRoom()
  loadCategories()
})
</script>

