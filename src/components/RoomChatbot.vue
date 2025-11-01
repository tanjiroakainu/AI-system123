<template>
  <div class="bg-white rounded-lg shadow-xl overflow-hidden">
    <!-- Chatbot Header -->
    <div class="bg-gradient-to-r from-halloween-green-600 to-candy-green-dark text-white px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
      <div class="flex items-center space-x-3">
        <div class="w-10 h-10 bg-candy-green-DEFAULT rounded-full flex items-center justify-center animate-pulse-slow shadow-lg">
          <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
        </div>
        <div>
          <h3 class="font-bold text-sm sm:text-base text-white drop-shadow-lg">🧙‍♂️ Room Assistant</h3>
          <p class="text-xs sm:text-sm text-white drop-shadow-md opacity-90">Ask me about available rooms</p>
        </div>
      </div>
      <button
        @click="showSuggestions = !showSuggestions"
        class="text-white hover:text-candy-green-light transform hover:scale-110 transition-all duration-300"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      </button>
    </div>

    <!-- Quick Suggestions -->
    <div v-if="showSuggestions" class="px-6 py-4 bg-gray-50 border-b">
      <div class="flex flex-wrap gap-2">
        <button
          v-for="suggestion in quickSuggestions"
          :key="suggestion"
          @click="sendMessage(suggestion)"
          class="px-3 py-1 bg-white border-2 border-halloween-green-200 rounded-full text-xs sm:text-sm text-gray-700 hover:bg-candy-green-light hover:border-halloween-green-500 transform hover:scale-110 transition-all duration-300"
        >
          {{ suggestion }}
        </button>
      </div>
    </div>

    <!-- Messages -->
    <div class="h-96 overflow-y-auto p-6 space-y-4 bg-gray-50">
      <div
        v-for="(message, index) in messages"
        :key="index"
        :class="message.type === 'user' ? 'flex justify-end' : 'flex justify-start'"
      >
        <div
          :class="[
            'max-w-xs lg:max-w-md px-4 py-2 rounded-lg',
            message.type === 'user'
              ? 'bg-gradient-to-r from-halloween-green-600 to-candy-green-dark text-white shadow-lg'
              : 'bg-white text-gray-800 shadow-lg border-2 border-halloween-green-100'
          ]"
        >
          <div v-if="message.type === 'bot' && message.rooms" class="space-y-3">
            <p class="font-semibold mb-2">{{ message.text }}</p>
            <div
              v-for="room in message.rooms"
              :key="room.id"
              class="border border-gray-200 rounded-lg p-3 bg-gray-50"
            >
              <div v-if="getRoomImages(room).length > 0" class="mb-3">
                <!-- Main Photo -->
                <div class="relative mb-2">
                  <img :src="getRoomImages(room)[0]" :alt="`Room ${room.number}`" class="w-full h-32 object-cover rounded-md" />
                  <!-- Photo Count Badge -->
                  <div class="absolute top-2 left-2 bg-black bg-opacity-70 text-white px-2 py-1 rounded-md text-xs font-semibold">
                    📷 {{ getRoomImages(room).length }} Photo{{ getRoomImages(room).length > 1 ? 's' : '' }}
                  </div>
                </div>
                <!-- All Photos Preview Grid (if more than 1) -->
                <div v-if="getRoomImages(room).length > 1" class="grid grid-cols-5 gap-1">
                  <div
                    v-for="(img, index) in getRoomImages(room).slice(0, 5)"
                    :key="index"
                    class="relative"
                  >
                    <img
                      :src="img"
                      :alt="`Room ${room.number} - Photo ${index + 1}`"
                      class="w-full h-12 object-cover rounded border border-gray-200"
                    />
                  </div>
                </div>
              </div>
              <div class="flex justify-between items-start mb-2">
                <div>
                  <h4 class="font-bold text-gray-900">Room {{ room.number }}</h4>
                  <p class="text-sm text-gray-600">{{ room.type }} • Floor {{ room.floor }}</p>
                  <span v-if="getCategoryName(room.categoryId)" class="text-xs text-halloween-green-600 font-semibold">
                    {{ getCategoryName(room.categoryId) }}
                  </span>
                </div>
                <span class="px-2 py-1 bg-green-100 text-green-800 text-xs font-semibold rounded-full">
                  Available
                </span>
              </div>
              <p class="text-sm text-gray-700 mb-2">{{ room.description }}</p>
              <div class="flex justify-between items-center">
                <div class="flex flex-wrap gap-1">
                  <span
                    v-for="amenity in room.amenities.slice(0, 3)"
                    :key="amenity"
                    class="px-2 py-0.5 bg-candy-green-light text-halloween-green-700 text-xs rounded border border-halloween-green-200"
                  >
                    {{ amenity }}
                  </span>
                </div>
                <p class="font-bold text-halloween-green-600">₱{{ room.price }}/night</p>
              </div>
              <p class="text-xs text-gray-500 mt-2">Capacity: {{ room.capacity }} guests</p>
            </div>
          </div>
          <div v-else>
            <p>{{ message.text }}</p>
          </div>
        </div>
      </div>
      <div v-if="isTyping" class="flex justify-start">
        <div class="bg-white text-gray-800 shadow px-4 py-2 rounded-lg">
          <div class="flex space-x-1">
            <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
            <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 0.2s"></div>
            <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 0.4s"></div>
          </div>
        </div>
      </div>
    </div>

    <!-- Input -->
    <div class="border-t bg-white p-4">
      <form @submit.prevent="handleSendMessage" class="flex space-x-2">
        <input
          v-model="userInput"
          type="text"
          placeholder="Ask about available rooms..."
          class="input-playful flex-1 text-sm sm:text-base"
        />
        <button
          type="submit"
          :disabled="!userInput.trim() || isTyping"
          class="btn-playful px-4 sm:px-6 py-2 text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Send
        </button>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getRooms } from '@/utils/rooms'
import { getCategories } from '@/utils/categories'
import type { Room, Category } from '@/types'

interface Message {
  type: 'user' | 'bot'
  text: string
  rooms?: Room[]
}

const messages = ref<Message[]>([
  {
    type: 'bot',
    text: 'Hello! I\'m your room assistant. I can help you find available rooms. Try asking "Show me available rooms" or "What rooms are available?"'
  }
])
const userInput = ref('')
const isTyping = ref(false)
const showSuggestions = ref(true)

const categories = ref<Category[]>([])
const quickSuggestions = [
  'Show available rooms',
  'What rooms are available?',
  'Show me all rooms',
  'What are the prices?',
  'Show categories'
]

function getAvailableRooms(): Room[] {
  return getRooms().filter(room => room.status === 'available')
}

function getCategoryName(categoryId?: string): string {
  if (!categoryId) return ''
  const category = categories.value.find(c => c.id === categoryId)
  return category?.name || ''
}

function getRoomImages(room: Room): string[] {
  if (room.images && room.images.length > 0) {
    return room.images
  }
  if (room.image) {
    return [room.image]
  }
  return []
}

function processMessage(input: string): Message {
  const lowerInput = input.toLowerCase()
  const availableRooms = getAvailableRooms()

  if (lowerInput.includes('category') || lowerInput.includes('categories')) {
    const allCategories = categories.value
    if (allCategories.length === 0) {
      return {
        type: 'bot',
        text: 'No categories available at the moment.'
      }
    }
    const categoryList = allCategories.map(c => c.name).join(', ')
    return {
      type: 'bot',
      text: `Available categories: ${categoryList}. You can filter rooms by category!`
    }
  } else if (lowerInput.includes('room') || lowerInput.includes('available') || lowerInput.includes('show')) {
    const allRooms = getRooms()
    const reserved = allRooms.filter(r => r.status === 'reserved').length
    const occupied = allRooms.filter(r => r.status === 'occupied').length
    const unavailable = allRooms.filter(r => r.status === 'reserved' || r.status === 'occupied' || r.status === 'maintenance').length
    
    if (availableRooms.length === 0) {
      return {
        type: 'bot',
        text: `Sorry, there are no available rooms at the moment. We have ${reserved} reserved rooms and ${occupied} occupied rooms. Please check back later!`
      }
    }
    
    let statusInfo = ''
    if (unavailable > 0) {
      statusInfo = ` (Note: ${unavailable} room${unavailable > 1 ? 's are' : ' is'} currently unavailable)`
    }
    
    return {
      type: 'bot',
      text: `I found ${availableRooms.length} available room${availableRooms.length > 1 ? 's' : ''}:${statusInfo}`,
      rooms: availableRooms
    }
  } else if (lowerInput.includes('status') || lowerInput.includes('unavailable') || lowerInput.includes('reserved')) {
    const allRooms = getRooms()
    const available = availableRooms.length
    const reserved = allRooms.filter(r => r.status === 'reserved').length
    const occupied = allRooms.filter(r => r.status === 'occupied').length
    const maintenance = allRooms.filter(r => r.status === 'maintenance').length
    
    return {
      type: 'bot',
      text: `Room Status Overview: ${available} available, ${reserved} reserved, ${occupied} occupied, and ${maintenance} under maintenance.`
    }
  } else if (lowerInput.includes('price') || lowerInput.includes('cost')) {
    if (availableRooms.length === 0) {
      return {
        type: 'bot',
        text: 'There are no available rooms to show prices for.'
      }
    }
    const priceInfo = availableRooms
      .map(r => `Room ${r.number}: ₱${r.price}/night`)
      .join(', ')
    return {
      type: 'bot',
      text: `Here are the prices for available rooms: ${priceInfo}. Would you like to see more details about any specific room?`
    }
  } else if (lowerInput.includes('help') || lowerInput.includes('what can you')) {
    return {
      type: 'bot',
      text: 'I can help you with: finding available rooms, checking prices, room details, and amenities. Just ask me anything about our rooms!'
    }
  } else {
    return {
      type: 'bot',
      text: 'I can help you find available rooms. Try asking "Show me available rooms" or ask about room prices and amenities. How can I assist you?'
    }
  }
}

function sendMessage(text: string) {
  if (!text.trim()) return

  // Add user message
  messages.value.push({
    type: 'user',
    text: text.trim()
  })

  userInput.value = ''
  isTyping.value = true
  showSuggestions.value = false

  // Simulate typing delay
  setTimeout(() => {
    const botResponse = processMessage(text)
    messages.value.push(botResponse)
    isTyping.value = false
  }, 1000)
}

function handleSendMessage() {
  sendMessage(userInput.value)
}

onMounted(() => {
  categories.value = getCategories()
  // Auto-load available rooms count
  const availableRooms = getAvailableRooms()
  if (availableRooms.length > 0) {
    setTimeout(() => {
      messages.value.push({
        type: 'bot',
        text: `By the way, we currently have ${availableRooms.length} available room${availableRooms.length > 1 ? 's' : ''} ready for booking! Would you like to see them?`
      })
    }, 2000)
  }
})
</script>

