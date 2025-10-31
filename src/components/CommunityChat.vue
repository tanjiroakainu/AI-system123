<template>
  <div class="px-4 py-6">
    <div class="max-w-4xl mx-auto">
      <h1 class="text-3xl font-bold text-gray-900 mb-6">Community Chat</h1>
      
      <div class="bg-white rounded-lg shadow-xl overflow-hidden flex flex-col" style="height: 600px;">
        <!-- Chat Header -->
        <div class="bg-gradient-to-r from-halloween-green-600 to-candy-green-dark text-white px-4 sm:px-6 py-4">
          <h2 class="font-bold text-lg">Community Discussion</h2>
          <p class="text-sm text-halloween-green-100">Chat with staff, admin, and other clients</p>
        </div>

        <!-- Messages -->
        <div class="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
          <div
            v-for="message in messages"
            :key="message.id"
            :class="message.userId === currentUserId ? 'flex justify-end' : 'flex justify-start'"
          >
            <div
              :class="[
                'max-w-xs lg:max-w-md px-4 py-2 rounded-lg',
                message.userId === currentUserId
                  ? 'bg-gradient-to-r from-halloween-green-600 to-candy-green-dark text-white'
                  : 'bg-white text-gray-800 shadow'
              ]"
            >
              <div class="flex items-center space-x-2 mb-1">
                <span
                  :class="{
                    'bg-purple-100 text-purple-800': message.userRole === 'admin',
                    'bg-blue-100 text-blue-800': message.userRole === 'staff',
                    'bg-green-100 text-green-800': message.userRole === 'client'
                  }"
                  class="px-2 py-0.5 text-xs font-semibold rounded-full"
                >
                  {{ message.userRole }}
                </span>
                <span class="text-xs opacity-75">{{ message.userName }}</span>
              </div>
              <p class="text-sm">{{ message.message }}</p>
              <p class="text-xs opacity-75 mt-1">
                {{ new Date(message.createdAt).toLocaleTimeString() }}
              </p>
            </div>
          </div>
          <div v-if="messages.length === 0" class="text-center text-gray-500 py-8">
            No messages yet. Start the conversation!
          </div>
        </div>

        <!-- Input -->
        <div class="border-t bg-white p-4">
          <form @submit.prevent="handleSendMessage" class="flex space-x-2">
            <input
              v-model="userInput"
              type="text"
              placeholder="Type your message..."
              class="input-playful flex-1 text-sm sm:text-base"
            />
            <button
              type="submit"
              :disabled="!userInput.trim()"
              class="btn-playful px-4 sm:px-6 py-2 text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Send
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { getChatMessages, addChatMessage } from '@/utils/chat'
import type { ChatMessage } from '@/types'

const authStore = useAuthStore()
const messages = ref<ChatMessage[]>([])
const userInput = ref('')
const currentUserId = ref<string | null>(null)
let refreshInterval: number | null = null

function loadMessages() {
  messages.value = getChatMessages()
}

function handleSendMessage() {
  if (!userInput.value.trim() || !authStore.user) return

  addChatMessage(
    authStore.user.id,
    authStore.user.name,
    authStore.user.role,
    userInput.value.trim()
  )

  userInput.value = ''
  loadMessages()
}

onMounted(() => {
  if (authStore.user) {
    currentUserId.value = authStore.user.id
  }
  loadMessages()
  
  // Auto-refresh messages every 2 seconds
  refreshInterval = window.setInterval(() => {
    loadMessages()
  }, 2000)
})

onUnmounted(() => {
  if (refreshInterval) {
    clearInterval(refreshInterval)
  }
})
</script>

