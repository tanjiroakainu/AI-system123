import type { PaymentMethod } from '@/types'

const DEFAULT_PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: '1',
    name: 'GCash',
    description: 'Mobile payment via GCash',
    isActive: true,
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    name: 'Cash',
    description: 'Pay with cash on arrival',
    isActive: true,
    createdAt: new Date().toISOString()
  }
]

export function getPaymentMethods(): PaymentMethod[] {
  const stored = localStorage.getItem('paymentMethods')
  if (stored) {
    return JSON.parse(stored)
  }
  localStorage.setItem('paymentMethods', JSON.stringify(DEFAULT_PAYMENT_METHODS))
  return DEFAULT_PAYMENT_METHODS
}

export function savePaymentMethods(methods: PaymentMethod[]): void {
  localStorage.setItem('paymentMethods', JSON.stringify(methods))
}

export function getPaymentMethodById(id: string): PaymentMethod | null {
  const methods = getPaymentMethods()
  return methods.find(m => m.id === id) || null
}

export function createPaymentMethod(method: Omit<PaymentMethod, 'id' | 'createdAt'>): PaymentMethod {
  const methods = getPaymentMethods()
  const newMethod: PaymentMethod = {
    ...method,
    id: Date.now().toString(),
    createdAt: new Date().toISOString()
  }
  methods.push(newMethod)
  savePaymentMethods(methods)
  return newMethod
}

export function updatePaymentMethod(id: string, updates: Partial<PaymentMethod>): PaymentMethod | null {
  const methods = getPaymentMethods()
  const index = methods.findIndex(m => m.id === id)
  if (index === -1) return null
  methods[index] = { ...methods[index], ...updates }
  savePaymentMethods(methods)
  return methods[index]
}

export function deletePaymentMethod(id: string): boolean {
  const methods = getPaymentMethods()
  const filtered = methods.filter(m => m.id !== id)
  if (filtered.length === methods.length) return false
  savePaymentMethods(filtered)
  return true
}

