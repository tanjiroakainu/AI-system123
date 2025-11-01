<template>
  <div class="px-4 py-4 sm:py-6">
    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
      <h1 class="text-2xl sm:text-3xl md:text-4xl font-bold text-gradient-green">🏠 Room Management</h1>
      <button
        @click="showAddModal = true"
        class="btn-playful px-4 py-2 rounded-md"
      >
        Add Room
      </button>
    </div>

    <!-- Add/Edit Room Modal -->
    <div
      v-if="showAddModal || editingRoom"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      @click.self="closeModal"
    >
      <div class="bg-white rounded-lg p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <h2 class="text-xl font-bold mb-4">{{ editingRoom ? 'Edit Room' : 'Add Room' }}</h2>
        <form @submit.prevent="handleSaveRoom" class="space-y-4">
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Room Number</label>
              <input
                v-model="roomForm.number"
                type="text"
                required
                class="input-playful w-full text-sm sm:text-base"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Floor</label>
              <input
                v-model.number="roomForm.floor"
                type="number"
                required
                class="input-playful w-full text-sm sm:text-base"
              />
            </div>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Room Type</label>
              <input
                v-model="roomForm.type"
                type="text"
                required
                class="input-playful w-full text-sm sm:text-base"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Category</label>
              <select
                v-model="roomForm.categoryId"
                class="input-playful w-full text-sm sm:text-base"
              >
                <option value="">No Category</option>
                <option v-for="cat in categories" :key="cat.id" :value="cat.id">
                  {{ cat.name }}
                </option>
              </select>
            </div>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Capacity</label>
            <input
              v-model.number="roomForm.capacity"
              type="number"
              required
              class="input-playful w-full text-sm sm:text-base"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Price per Night</label>
            <input
              v-model.number="roomForm.price"
              type="number"
              required
              step="0.01"
              class="input-playful w-full text-sm sm:text-base"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Status</label>
            <select
              v-model="roomForm.status"
              class="input-playful w-full text-sm sm:text-base"
            >
              <option value="available">Available</option>
              <option value="occupied">Occupied</option>
              <option value="maintenance">Maintenance</option>
              <option value="reserved">Reserved</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              v-model="roomForm.description"
              rows="3"
              class="input-playful w-full text-sm sm:text-base"
            ></textarea>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Amenities (comma separated)</label>
            <input
              v-model="amenitiesInput"
              type="text"
              placeholder="WiFi, TV, AC, Mini Bar"
              class="input-playful w-full text-sm sm:text-base"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Room Photos (Up to 5 photos)</label>
            <input
              ref="fileInputRef"
              @change="handleMultipleFileSelect"
              type="file"
              accept="image/*"
              multiple
              class="input-playful w-full text-sm sm:text-base"
            />
            <p class="mt-1 text-xs text-gray-500">Choose files (up to 5 photos) for this room. Currently: {{ roomForm.images.length }}/5</p>
            <p v-if="photoUploadError" class="mt-1 text-xs text-red-600 font-semibold">{{ photoUploadError }}</p>
            <p v-if="photoUploadSuccess" class="mt-1 text-xs text-green-600 font-semibold">{{ photoUploadSuccess }}</p>
            <div v-if="roomForm.images && roomForm.images.length > 0" class="mt-3">
              <p class="text-xs text-gray-600 mb-2">Preview ({{ roomForm.images.length }}/5):</p>
              <div class="grid grid-cols-3 sm:grid-cols-5 gap-2">
                <div
                  v-for="(img, index) in roomForm.images"
                  :key="index"
                  class="relative"
                >
                  <img :src="img" :alt="`Room photo ${index + 1}`" class="w-full h-20 object-cover rounded-md border" />
                  <button
                    @click="removeImage(index)"
                    type="button"
                    class="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center hover:bg-red-600"
                  >
                    ×
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div class="flex space-x-3">
            <button
              type="submit"
              class="btn-playful flex-1 py-2 rounded-md"
            >
              {{ editingRoom ? 'Update' : 'Add' }} Room
            </button>
            <button
              type="button"
              @click="closeModal"
              class="flex-1 bg-gray-300 text-gray-700 py-2 rounded-md hover:bg-gray-400"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>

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
        <div class="flex space-x-2">
          <button
            @click="editRoom(room)"
              class="btn-playful flex-1 py-2 rounded-md text-sm"
          >
            Edit
          </button>
          <button
            @click="deleteRoom(room.id)"
            class="flex-1 bg-red-600 text-white py-2 rounded-md hover:bg-red-700 text-sm"
          >
            Delete
          </button>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getRooms, createRoom, updateRoom, deleteRoom as deleteRoomUtil } from '@/utils/rooms'
import { getCategories } from '@/utils/categories'
import type { Room, Category } from '@/types'

const router = useRouter()

const rooms = ref<Room[]>([])
const categories = ref<Category[]>([])
const showAddModal = ref(false)
const editingRoom = ref<Room | null>(null)
const roomForm = ref({
  number: '',
  type: '',
  categoryId: '' as string | undefined,
  status: 'available' as Room['status'],
  price: 0,
  amenities: [] as string[],
  description: '',
  capacity: 2,
  floor: 1,
  images: [] as string[]
})
const amenitiesInput = ref('')
const fileInputRef = ref<HTMLInputElement | null>(null)
const photoUploadError = ref('')
const photoUploadSuccess = ref('')

function loadRooms() {
  rooms.value = getRooms()
}

function loadCategories() {
  categories.value = getCategories()
}

function closeModal() {
  showAddModal.value = false
  editingRoom.value = null
  roomForm.value = {
    number: '',
    type: '',
    categoryId: undefined,
    status: 'available',
    price: 0,
    amenities: [],
    description: '',
    capacity: 2,
    floor: 1,
    images: []
  }
  amenitiesInput.value = ''
  photoUploadError.value = ''
  photoUploadSuccess.value = ''
  if (fileInputRef.value) {
    fileInputRef.value.value = ''
  }
}

function handleMultipleFileSelect(event: Event) {
  const target = event.target as HTMLInputElement
  const files = target.files
  if (!files || files.length === 0) return

  // Clear previous messages
  photoUploadError.value = ''
  photoUploadSuccess.value = ''

  // Check current image count
  const currentCount = roomForm.value.images.length
  const remainingSlots = 5 - currentCount

  if (remainingSlots <= 0) {
    photoUploadError.value = 'Maximum of 5 photos allowed. Please remove some photos first.'
    if (fileInputRef.value) {
      fileInputRef.value.value = ''
    }
    return
  }

  // Limit to remaining slots
  const filesToProcess = Math.min(files.length, remainingSlots)
  
  // If user selected more than remaining slots, show warning
  if (files.length > remainingSlots) {
    photoUploadError.value = `You selected ${files.length} photos, but only ${remainingSlots} slot(s) remaining. Only the first ${remainingSlots} will be added.`
  }

  const newImages: Promise<string>[] = []

  for (let i = 0; i < filesToProcess; i++) {
    const file = files[i]
    
    // Validate file type
    if (!file.type.startsWith('image/')) {
      photoUploadError.value = `File "${file.name}" is not an image. Skipping...`
      continue
    }

    // Validate file size (max 5MB per image)
    if (file.size > 5 * 1024 * 1024) {
      photoUploadError.value = `File "${file.name}" is too large (max 5MB). Skipping...`
      continue
    }

    const promise = new Promise<string>((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = (e) => {
        const result = e.target?.result as string
        resolve(result)
      }
      reader.onerror = () => {
        reject(new Error(`Failed to read file: ${file.name}`))
      }
      reader.readAsDataURL(file)
    })
    newImages.push(promise)
  }

  if (newImages.length === 0) {
    if (fileInputRef.value) {
      fileInputRef.value.value = ''
    }
    return
  }

  Promise.all(newImages)
    .then((imageResults) => {
      roomForm.value.images = [...roomForm.value.images, ...imageResults]
      photoUploadSuccess.value = `Successfully added ${imageResults.length} photo(s)!`
      // Reset file input
      if (fileInputRef.value) {
        fileInputRef.value.value = ''
      }
      // Clear success message after 3 seconds
      setTimeout(() => {
        photoUploadSuccess.value = ''
      }, 3000)
    })
    .catch((error) => {
      photoUploadError.value = `Error uploading photos: ${error.message}`
      if (fileInputRef.value) {
        fileInputRef.value.value = ''
      }
    })
}

function removeImage(index: number) {
  roomForm.value.images.splice(index, 1)
}

function editRoom(room: Room) {
  editingRoom.value = room
  roomForm.value = {
    number: room.number,
    type: room.type,
    categoryId: room.categoryId || undefined,
    status: room.status,
    price: room.price,
    amenities: room.amenities,
    description: room.description,
    capacity: room.capacity,
    floor: room.floor,
    images: room.images || (room.image ? [room.image] : [])
  }
  amenitiesInput.value = room.amenities.join(', ')
  photoUploadError.value = ''
  photoUploadSuccess.value = ''
  if (fileInputRef.value) {
    fileInputRef.value.value = ''
  }
}

function handleSaveRoom() {
  roomForm.value.amenities = amenitiesInput.value
    .split(',')
    .map(a => a.trim())
    .filter(a => a)

  // Ensure images array is properly saved - preserve it even if empty initially
  const roomData: Partial<Room> = {
    number: roomForm.value.number,
    type: roomForm.value.type,
    categoryId: roomForm.value.categoryId,
    status: roomForm.value.status,
    price: roomForm.value.price,
    amenities: roomForm.value.amenities,
    description: roomForm.value.description,
    capacity: roomForm.value.capacity,
    floor: roomForm.value.floor,
    images: roomForm.value.images && roomForm.value.images.length > 0 ? roomForm.value.images : []
  }

  if (editingRoom.value) {
    updateRoom(editingRoom.value.id, roomData)
  } else {
    createRoom(roomData as Omit<Room, 'id'>)
  }
  loadRooms()
  closeModal()
}

function deleteRoom(id: string) {
  if (confirm('Are you sure you want to delete this room?')) {
    deleteRoomUtil(id)
    loadRooms()
  }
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
    name: 'AdminRoomDetail',
    params: { id: room.id }
  })
}

onMounted(() => {
  loadRooms()
  loadCategories()
})
</script>

