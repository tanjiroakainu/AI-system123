import type { Reservation } from '@/types'

export function getReservations(): Reservation[] {
  const stored = localStorage.getItem('reservations')
  if (stored) {
    return JSON.parse(stored)
  }
  return []
}

export function saveReservations(reservations: Reservation[]): void {
  localStorage.setItem('reservations', JSON.stringify(reservations))
}

export function getUserReservations(userId: string): Reservation[] {
  return getReservations().filter(r => r.userId === userId)
}

export function createReservation(reservation: Omit<Reservation, 'id' | 'createdAt'>): Reservation {
  const reservations = getReservations()
  const newReservation: Reservation = {
    ...reservation,
    id: Date.now().toString(),
    createdAt: new Date().toISOString()
  }
  reservations.push(newReservation)
  saveReservations(reservations)
  return newReservation
}

export function updateReservation(id: string, updates: Partial<Reservation>): Reservation | null {
  const reservations = getReservations()
  const index = reservations.findIndex(r => r.id === id)
  if (index === -1) return null
  reservations[index] = { ...reservations[index], ...updates }
  saveReservations(reservations)
  return reservations[index]
}

