<template>
  <div class="px-4 py-4 sm:py-6">
    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
      <h1 class="text-2xl sm:text-3xl md:text-4xl font-bold text-gradient-green">👥 User Management</h1>
      <button
        @click="showAddStaffModal = true"
        class="btn-playful px-4 py-2 rounded-md"
      >
        Add Staff
      </button>
    </div>

    <!-- Add Staff Modal -->
    <div
      v-if="showAddStaffModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      @click.self="showAddStaffModal = false"
    >
      <div class="bg-white rounded-lg p-6 max-w-md w-full">
        <h2 class="text-xl font-bold mb-4">Add Staff Member</h2>
        <form @submit.prevent="handleAddStaff" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <input
              v-model="newStaff.name"
              type="text"
              required
              class="input-playful w-full text-sm sm:text-base"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              v-model="newStaff.email"
              type="email"
              required
              class="input-playful w-full text-sm sm:text-base"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              v-model="newStaff.password"
              type="password"
              required
              class="input-playful w-full text-sm sm:text-base"
            />
          </div>
          <div v-if="error" class="text-red-500 text-sm">{{ error }}</div>
          <div class="flex space-x-3">
            <button
              type="submit"
              class="btn-playful flex-1 py-2 rounded-md"
            >
              Add Staff
            </button>
            <button
              type="button"
              @click="showAddStaffModal = false"
              class="flex-1 bg-gray-300 text-gray-700 py-2 rounded-md hover:bg-gray-400"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Users Table -->
    <div class="bg-white rounded-lg shadow overflow-hidden">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Name
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Email
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Role
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Created At
            </th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr v-for="user in users" :key="user.id" class="hover:bg-gray-50">
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
              {{ user.name }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
              {{ user.email }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
              <span
                :class="{
                  'bg-purple-100 text-purple-800': user.role === 'admin',
                  'bg-blue-100 text-blue-800': user.role === 'staff',
                  'bg-green-100 text-green-800': user.role === 'client'
                }"
                class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full"
              >
                {{ user.role }}
              </span>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
              {{ new Date(user.createdAt).toLocaleDateString() }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getUsers, createUser } from '@/utils/auth'
import type { User } from '@/types'

const users = ref<User[]>([])
const showAddStaffModal = ref(false)
const error = ref('')
const newStaff = ref({
  name: '',
  email: '',
  password: ''
})

function loadUsers() {
  users.value = getUsers()
}

function handleAddStaff() {
  error.value = ''
  const existingUser = users.value.find(u => u.email === newStaff.value.email)
  if (existingUser) {
    error.value = 'Email already exists'
    return
  }
  createUser(newStaff.value.email, newStaff.value.password, newStaff.value.name, 'staff')
  loadUsers()
  showAddStaffModal.value = false
  newStaff.value = { name: '', email: '', password: '' }
}

onMounted(() => {
  loadUsers()
})
</script>

