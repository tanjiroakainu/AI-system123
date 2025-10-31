<template>
  <div class="px-4 py-6">
    <h1 class="text-3xl font-bold text-gray-900 mb-6">Payment Management</h1>
    
    <div class="bg-white rounded-lg shadow p-6 mb-6">
      <h2 class="text-xl font-semibold mb-4">Payment Method</h2>
      <form @submit.prevent="handleSavePayment" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Select Payment Method</label>
          <div class="space-y-3">
            <label
              v-for="method in activePaymentMethods"
              :key="method.id"
              class="flex items-center p-3 border-2 rounded-lg cursor-pointer hover:bg-gray-50"
              :class="paymentForm.method === method.name.toLowerCase() ? 'border-blue-500 bg-blue-50' : 'border-gray-200'"
            >
              <input
                v-model="paymentForm.method"
                type="radio"
                :value="method.name.toLowerCase()"
                class="mr-3"
              />
              <div class="flex-1">
                <div class="font-semibold text-gray-900">{{ method.name }}</div>
                <div class="text-sm text-gray-600">{{ method.description }}</div>
              </div>
            </label>
          </div>
        </div>

        <div v-if="needsAccountDetailsInput" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Account Name</label>
            <input
              v-model="paymentForm.accountName"
              type="text"
              required
              class="input-playful w-full text-sm sm:text-base"
              placeholder="Enter account name"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Account Number</label>
            <input
              v-model="paymentForm.accountNumber"
              type="text"
              required
              class="input-playful w-full text-sm sm:text-base"
              placeholder="Enter account number"
            />
          </div>
        </div>

        <div v-if="success" class="text-green-500 text-sm">{{ success }}</div>
        <div v-if="error" class="text-red-500 text-sm">{{ error }}</div>

        <button
          type="submit"
          class="btn-playful w-full py-2 rounded-md"
        >
          Save Payment Method
        </button>
      </form>
    </div>

    <div v-if="currentPayment" class="bg-white rounded-lg shadow p-6">
      <h2 class="text-xl font-semibold mb-4">Current Payment Method</h2>
      <div class="space-y-2">
        <div class="flex justify-between">
          <span class="text-gray-600">Method:</span>
          <span class="font-semibold uppercase">{{ currentPayment.method }}</span>
        </div>
        <div v-if="currentPayment.method === 'gcash'" class="space-y-2">
          <div class="flex justify-between">
            <span class="text-gray-600">Account Name:</span>
            <span class="font-semibold">{{ currentPayment.accountName }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-gray-600">Account Number:</span>
            <span class="font-semibold">{{ currentPayment.accountNumber }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { getUserPayment, createPayment } from '@/utils/payments'
import { getPaymentMethods } from '@/utils/paymentMethods'
import type { Payment, PaymentMethod } from '@/types'

const authStore = useAuthStore()
const currentPayment = ref<Payment | null>(null)
const paymentMethods = ref<PaymentMethod[]>([])
const paymentForm = ref({
  method: 'gcash' as string,
  accountName: '',
  accountNumber: ''
})
const success = ref('')
const error = ref('')

const activePaymentMethods = computed(() => {
  return paymentMethods.value.filter(m => m.isActive)
})

const needsAccountDetailsInput = computed(() => {
  return ['gcash', 'paypal', 'bank transfer'].some(name =>
    paymentForm.value.method.toLowerCase().includes(name)
  )
})

function loadPayment() {
  if (authStore.user) {
    currentPayment.value = getUserPayment(authStore.user.id)
    if (currentPayment.value) {
      paymentForm.value.method = currentPayment.value.method
      paymentForm.value.accountName = currentPayment.value.accountName || ''
      paymentForm.value.accountNumber = currentPayment.value.accountNumber || ''
    } else if (activePaymentMethods.value.length > 0) {
      paymentForm.value.method = activePaymentMethods.value[0].name.toLowerCase()
    }
  }
}

function loadPaymentMethods() {
  paymentMethods.value = getPaymentMethods()
}

function handleSavePayment() {
  if (!authStore.user) return

  error.value = ''
  success.value = ''

  const selectedMethod = activePaymentMethods.value.find(
    m => m.name.toLowerCase() === paymentForm.value.method.toLowerCase()
  )

  if (!selectedMethod) {
    error.value = 'Please select a valid payment method'
    return
  }

  // Check if GCash or similar methods need account details
  const needsAccountDetails = ['gcash', 'paypal', 'bank transfer'].some(name =>
    paymentForm.value.method.toLowerCase().includes(name)
  )

  if (needsAccountDetails && (!paymentForm.value.accountName || !paymentForm.value.accountNumber)) {
    error.value = 'Please fill in all payment details'
    return
  }

  createPayment({
    userId: authStore.user.id,
    method: paymentForm.value.method as 'gcash' | 'cash',
    accountName: needsAccountDetails ? paymentForm.value.accountName : undefined,
    accountNumber: needsAccountDetails ? paymentForm.value.accountNumber : undefined
  })

  success.value = 'Payment method saved successfully!'
  loadPayment()
}

onMounted(() => {
  loadPaymentMethods()
  loadPayment()
})
</script>

