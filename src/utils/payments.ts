import type { Payment } from '@/types'

export function getPayments(): Payment[] {
  const stored = localStorage.getItem('payments')
  if (stored) {
    return JSON.parse(stored)
  }
  return []
}

export function savePayments(payments: Payment[]): void {
  localStorage.setItem('payments', JSON.stringify(payments))
}

export function getUserPayment(userId: string): Payment | null {
  const payments = getPayments()
  return payments.find(p => p.userId === userId) || null
}

export function createPayment(payment: Omit<Payment, 'id' | 'createdAt'>): Payment {
  const payments = getPayments()
  const existing = payments.findIndex(p => p.userId === payment.userId)
  
  const newPayment: Payment = {
    ...payment,
    id: Date.now().toString(),
    createdAt: new Date().toISOString()
  }
  
  if (existing !== -1) {
    payments[existing] = newPayment
  } else {
    payments.push(newPayment)
  }
  
  savePayments(payments)
  return newPayment
}

export function updatePayment(userId: string, updates: Partial<Payment>): Payment | null {
  const payments = getPayments()
  const index = payments.findIndex(p => p.userId === userId)
  if (index === -1) return null
  payments[index] = { ...payments[index], ...updates }
  savePayments(payments)
  return payments[index]
}

