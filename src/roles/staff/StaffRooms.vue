<template>
  <div class="px-4 py-6">
    <h1 class="text-3xl font-bold text-gray-900 mb-6">Room Management</h1>

    <!-- Rooms Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="room in rooms"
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
            @click="viewRoomDetails(room)"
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
          <div class="grid grid-cols-3 sm:grid-cols-5 gap-2">
            <div
              v-for="(img, index) in getRoomImages(room).slice(0, 5)"
              :key="index"
              class="relative cursor-pointer group"
              @click="viewRoomDetails(room)"
            >
              <img
                :src="img"
                :alt="`Room ${room.number} - Photo ${index + 1}`"
                class="w-full h-20 object-cover rounded-md border border-gray-200 group-hover:border-blue-500 transition"
              />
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
          <span
            :class="{
              'bg-green-100 text-green-800': room.status === 'available',
              'bg-red-100 text-red-800': room.status === 'occupied',
              'bg-yellow-100 text-yellow-800': room.status === 'maintenance',
              'bg-blue-100 text-blue-800': room.status === 'reserved'
            }"
            class="px-2 py-1 text-xs font-semibold rounded-full"
          >
            {{ room.status }}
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
        <div class="space-y-2">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Update Status</label>
            <select
              :value="room.status"
              @change="updateRoomStatus(room.id, ($event.target as HTMLSelectElement).value)"
              class="input-playful w-full text-sm sm:text-base"
            >
              <option value="available">Available</option>
              <option value="occupied">Occupied</option>
              <option value="maintenance">Maintenance</option>
              <option value="reserved">Reserved</option>
            </select>
          </div>
          <button
            @click="openPhotoUploadModal(room)"
            class="btn-playful w-full py-2 rounded-md text-sm"
          >
            Add Photos
          </button>
        </div>
      </div>
    </div>


    <!-- Photo Upload Modal -->
    <div
      v-if="showPhotoUploadModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      @click.self="showPhotoUploadModal = false"
    >
      <div class="bg-white rounded-lg p-6 max-w-md w-full">
        <h2 class="text-xl font-bold mb-4">Add Photos to Room {{ selectedRoom?.number }}</h2>
        <form @submit.prevent="handlePhotoUpload" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Room Photos (Up to 5 photos)</label>
            <input
              @change="handleMultipleFileSelect"
              type="file"
              accept="image/*"
              multiple
              ref="fileInput"
              class="input-playful w-full text-sm sm:text-base"
            />
            <p class="mt-1 text-xs text-gray-500">Choose files (up to 5 photos) for this room</p>
            <div v-if="uploadImages.length > 0" class="mt-3">
              <p class="text-xs text-gray-600 mb-2">Preview ({{ uploadImages.length }}/5):</p>
              <div class="grid grid-cols-5 gap-2">
                <div
                  v-for="(img, index) in uploadImages"
                  :key="index"
                  class="relative"
                >
                  <img :src="img" :alt="`Photo ${index + 1}`" class="w-full h-20 object-cover rounded-md border" />
                  <button
                    @click="removeUploadImage(index)"
                    type="button"
                    class="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center hover:bg-red-600"
                  >
                    ×
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div v-if="error" class="text-red-500 text-sm">{{ error }}</div>
          <div v-if="success" class="text-green-500 text-sm">{{ success }}</div>
          <div class="flex space-x-3">
            <button
              type="submit"
              class="btn-playful flex-1 py-2 rounded-md"
            >
              Upload Photos
            </button>
            <button
              type="button"
              @click="closePhotoUploadModal"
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
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getRooms, updateRoom } from '@/utils/rooms'
import { getCategories } from '@/utils/categories'
import type { Room, Category } from '@/types'

const router = useRouter()

const rooms = ref<Room[]>([])
const categories = ref<Category[]>([])
const showPhotoUploadModal = ref(false)
const uploadImages = ref<string[]>([])
const selectedRoom = ref<Room | null>(null)
const fileInput = ref<HTMLInputElement | null>(null)
const error = ref('')
const success = ref('')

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
    return room.images.filter(img => img && img.trim().length > 0)
  }
  // Fall back to single image (legacy format)
  if (room.image && room.image.trim().length > 0) {
    return [room.image]
  }
  return []
}

function viewRoomDetails(room: Room) {
  router.push({
    name: 'StaffRoomDetail',
    params: { id: room.id }
  })
}

function openPhotoUploadModal(room: Room) {
  selectedRoom.value = room
  showPhotoUploadModal.value = true
  uploadImages.value = []
  error.value = ''
  success.value = ''
  if (fileInput.value) {
    fileInput.value.value = ''
  }
}

function closePhotoUploadModal() {
  showPhotoUploadModal.value = false
  uploadImages.value = []
  selectedRoom.value = null
}

function handleMultipleFileSelect(event: Event) {
  const target = event.target as HTMLInputElement
  const files = target.files
  if (!files || files.length === 0) return

  const maxFiles = Math.min(files.length, 5 - uploadImages.value.length)
  const newImages: Promise<string>[] = []

  for (let i = 0; i < maxFiles; i++) {
    const file = files[i]
    const promise = new Promise<string>((resolve) => {
      const reader = new FileReader()
      reader.onload = (e) => {
        const result = e.target?.result as string
        resolve(result)
      }
      reader.readAsDataURL(file)
    })
    newImages.push(promise)
  }

  Promise.all(newImages).then((imageResults) => {
    uploadImages.value = [...uploadImages.value, ...imageResults]
  })
}

function removeUploadImage(index: number) {
  uploadImages.value.splice(index, 1)
}

function handlePhotoUpload() {
  if (!selectedRoom.value || uploadImages.value.length === 0) {
    error.value = 'Please select at least one photo'
    return
  }

  error.value = ''
  success.value = ''

  const currentImages = getRoomImages(selectedRoom.value)
  const updatedImages = [...currentImages, ...uploadImages.value].slice(0, 5)

  updateRoom(selectedRoom.value.id, { images: updatedImages })

  success.value = 'Photos uploaded successfully!'
  loadRooms()
  setTimeout(() => {
    closePhotoUploadModal()
  }, 1500)
}

function updateRoomStatus(id: string, status: string) {
  const validStatuses: Room['status'][] = ['available', 'occupied', 'maintenance', 'reserved']
  if (validStatuses.includes(status as Room['status'])) {
    updateRoom(id, { status: status as Room['status'] })
    loadRooms()
  }
}

onMounted(() => {
  loadRooms()
  loadCategories()
})
</script>

