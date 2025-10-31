import type { Category } from '@/types'

const DEFAULT_CATEGORIES: Category[] = [
  {
    id: '1',
    name: 'Standard',
    description: 'Comfortable and affordable rooms',
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    name: 'Deluxe',
    description: 'Spacious rooms with premium amenities',
    createdAt: new Date().toISOString()
  },
  {
    id: '3',
    name: 'Suite',
    description: 'Luxurious suites with premium features',
    createdAt: new Date().toISOString()
  },
  {
    id: '4',
    name: 'Executive',
    description: 'Business-friendly rooms with workspace',
    createdAt: new Date().toISOString()
  },
  {
    id: '5',
    name: 'Family',
    description: 'Spacious rooms perfect for families',
    createdAt: new Date().toISOString()
  },
  {
    id: '6',
    name: 'Penthouse',
    description: 'Ultra-luxurious top-floor accommodations',
    createdAt: new Date().toISOString()
  },
  {
    id: '7',
    name: 'Ocean View',
    description: 'Rooms with stunning ocean views',
    createdAt: new Date().toISOString()
  },
  {
    id: '8',
    name: 'City View',
    description: 'Rooms overlooking the city skyline',
    createdAt: new Date().toISOString()
  }
]

export function getCategories(): Category[] {
  const stored = localStorage.getItem('categories')
  if (stored) {
    return JSON.parse(stored)
  }
  localStorage.setItem('categories', JSON.stringify(DEFAULT_CATEGORIES))
  return DEFAULT_CATEGORIES
}

export function saveCategories(categories: Category[]): void {
  localStorage.setItem('categories', JSON.stringify(categories))
}

export function getCategoryById(id: string): Category | null {
  const categories = getCategories()
  return categories.find(c => c.id === id) || null
}

export function createCategory(category: Omit<Category, 'id' | 'createdAt'>): Category {
  const categories = getCategories()
  const newCategory: Category = {
    ...category,
    id: Date.now().toString(),
    createdAt: new Date().toISOString()
  }
  categories.push(newCategory)
  saveCategories(categories)
  return newCategory
}

export function updateCategory(id: string, updates: Partial<Category>): Category | null {
  const categories = getCategories()
  const index = categories.findIndex(c => c.id === id)
  if (index === -1) return null
  categories[index] = { ...categories[index], ...updates }
  saveCategories(categories)
  return categories[index]
}

export function deleteCategory(id: string): boolean {
  const categories = getCategories()
  const filtered = categories.filter(c => c.id !== id)
  if (filtered.length === categories.length) return false
  saveCategories(filtered)
  return true
}

