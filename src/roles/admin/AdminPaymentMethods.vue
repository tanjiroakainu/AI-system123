<template>
  <div class="px-4 py-4 sm:py-6">
    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
      <h1 class="text-2xl sm:text-3xl md:text-4xl font-bold text-gradient-green">💳 Payment Methods Management</h1>
      <button
        @click="showAddModal = true"
        class="btn-playful px-4 py-2 rounded-md"
      >
        Add Payment Method
      </button>
    </div>

    <!-- Add/Edit Payment Method Modal -->
    <div
      v-if="showAddModal || editingMethod"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      @click.self="closeModal"
    >
      <div class="bg-white rounded-lg p-6 max-w-md w-full">
        <h2 class="text-xl font-bold mb-4">{{ editingMethod ? 'Edit Payment Method' : 'Add Payment Method' }}</h2>
        <form @submit.prevent="handleSaveMethod" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Payment Method Name</label>
            <input
              v-model="methodForm.name"
              type="text"
              required
              class="input-playful w-full text-sm sm:text-base"
              placeholder="e.g., Credit Card, PayPal, Bank Transfer"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              v-model="methodForm.description"
              rows="3"
              required
              class="input-playful w-full text-sm sm:text-base"
              placeholder="Describe this payment method..."
            ></textarea>
          </div>
          <div>
            <label class="flex items-center space-x-2">
              <input
                v-model="methodForm.isActive"
                type="checkbox"
                class="w-4 h-4 text-halloween-green-600 border-gray-300 rounded focus:ring-halloween-green-500"
              />
              <span class="text-sm font-medium text-gray-700">Active (visible to clients)</span>
            </label>
          </div>
          <div v-if="error" class="text-red-500 text-sm">{{ error }}</div>
          <div class="flex space-x-3">
            <button
              type="submit"
              class="btn-playful flex-1 py-2 rounded-md"
            >
              {{ editingMethod ? 'Update' : 'Add' }} Method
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

    <!-- Payment Methods Table -->
    <div class="bg-white rounded-lg shadow overflow-hidden">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Name
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Description
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Status
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Created At
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr v-for="method in paymentMethods" :key="method.id" class="hover:bg-gray-50">
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
              {{ method.name }}
            </td>
            <td class="px-6 py-4 text-sm text-gray-500">
              {{ method.description }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
              <span
                :class="method.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'"
                class="px-2 py-1 text-xs font-semibold rounded-full"
              >
                {{ method.isActive ? 'Active' : 'Inactive' }}
              </span>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
              {{ new Date(method.createdAt).toLocaleDateString() }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
              <button
                @click="editMethod(method)"
                class="text-blue-600 hover:text-blue-900"
              >
                Edit
              </button>
              <button
                @click="deleteMethod(method.id)"
                class="text-red-600 hover:text-red-900"
              >
                Delete
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import {
  getPaymentMethods,
  createPaymentMethod,
  updatePaymentMethod,
  deletePaymentMethod as deleteMethodUtil
} from '@/utils/paymentMethods'
import type { PaymentMethod } from '@/types'

const paymentMethods = ref<PaymentMethod[]>([])
const showAddModal = ref(false)
const editingMethod = ref<PaymentMethod | null>(null)
const methodForm = ref({
  name: '',
  description: '',
  isActive: true
})
const error = ref('')

function loadPaymentMethods() {
  paymentMethods.value = getPaymentMethods()
}

function closeModal() {
  showAddModal.value = false
  editingMethod.value = null
  methodForm.value = { name: '', description: '', isActive: true }
  error.value = ''
}

function editMethod(method: PaymentMethod) {
  editingMethod.value = method
  methodForm.value = { ...method }
}

function handleSaveMethod() {
  error.value = ''
  
  if (editingMethod.value) {
    updatePaymentMethod(editingMethod.value.id, methodForm.value)
  } else {
    createPaymentMethod(methodForm.value)
  }
  
  loadPaymentMethods()
  closeModal()
}

function deleteMethod(id: string) {
  if (confirm('Are you sure you want to delete this payment method?')) {
    deleteMethodUtil(id)
    loadPaymentMethods()
  }
}

onMounted(() => {
  loadPaymentMethods()
})
</script>

