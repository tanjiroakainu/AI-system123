export type UserRole = 'client' | 'staff' | 'admin'

export interface User {
  id: string
  email: string
  password: string
  name: string
  role: UserRole
  createdAt: string
}

export interface Category {
  id: string
  name: string
  description: string
  createdAt: string
}

export interface Room {
  id: string
  number: string
  type: string
  categoryId?: string
  status: 'available' | 'occupied' | 'maintenance' | 'reserved'
  price: number
  amenities: string[]
  description: string
  capacity: number
  floor: number
  images?: string[] // Array of Base64 or URLs - multiple photos
  image?: string // Legacy single image support
  imageFile?: File // For file upload
}

export interface Booking {
  id: string
  roomId: string
  userId: string
  checkIn: string
  checkOut: string
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed'
  totalPrice: number
  createdAt: string
}

export interface Payment {
  id: string
  userId: string
  method: 'gcash' | 'cash'
  accountName?: string
  accountNumber?: string
  createdAt: string
}

export interface PaymentMethod {
  id: string
  name: string
  description: string
  isActive: boolean
  createdAt: string
}

export interface ChatMessage {
  id: string
  userId: string
  userName: string
  userRole: UserRole
  message: string
  createdAt: string
}

export interface Reservation {
  id: string
  roomId: string
  userId: string
  checkIn: string
  checkOut: string
  status: 'pending' | 'confirmed' | 'cancelled'
  totalPrice: number
  paymentMethod?: 'gcash' | 'cash'
  paymentStatus?: 'paid' | 'unpaid'
  createdAt: string
}

