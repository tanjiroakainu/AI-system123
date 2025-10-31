import type { Room } from '@/types'

// Placeholder image data URIs for default rooms
const DEFAULT_ROOM_IMAGE = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgZmlsbD0iI2U1ZTdmNSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LXNpemU9IjI0IiBmaWxsPSIjOTk5IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSI+Um9vbSBJbWFnZTwvdGV4dD48L3N2Zz4='

const DEFAULT_ROOMS: Room[] = [
  {
    id: '1',
    number: '101',
    type: 'Standard',
    status: 'available',
    price: 100,
    amenities: ['WiFi', 'TV', 'AC'],
    description: 'Comfortable standard room with essential amenities',
    capacity: 2,
    floor: 1,
    images: [DEFAULT_ROOM_IMAGE, DEFAULT_ROOM_IMAGE, DEFAULT_ROOM_IMAGE]
  },
  {
    id: '2',
    number: '102',
    type: 'Deluxe',
    status: 'available',
    price: 150,
    amenities: ['WiFi', 'TV', 'AC', 'Mini Bar'],
    description: 'Spacious deluxe room with premium features',
    capacity: 3,
    floor: 1,
    images: [DEFAULT_ROOM_IMAGE, DEFAULT_ROOM_IMAGE]
  },
  {
    id: '3',
    number: '201',
    type: 'Suite',
    status: 'available',
    price: 250,
    amenities: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Jacuzzi'],
    description: 'Luxurious suite with jacuzzi and premium amenities',
    capacity: 4,
    floor: 2,
    images: [DEFAULT_ROOM_IMAGE, DEFAULT_ROOM_IMAGE, DEFAULT_ROOM_IMAGE, DEFAULT_ROOM_IMAGE]
  },
  {
    id: '4',
    number: '301',
    type: 'Executive',
    status: 'available',
    price: 200,
    amenities: ['WiFi', 'TV', 'AC', 'Desk', 'Coffee Maker'],
    description: 'Executive room perfect for business travelers',
    capacity: 2,
    floor: 3,
    images: [DEFAULT_ROOM_IMAGE, DEFAULT_ROOM_IMAGE]
  },
  {
    id: '5',
    number: '401',
    type: 'Family',
    status: 'available',
    price: 180,
    amenities: ['WiFi', 'TV', 'AC', 'Extra Beds', 'Play Area'],
    description: 'Family-friendly room with extra space',
    capacity: 6,
    floor: 4,
    images: [DEFAULT_ROOM_IMAGE, DEFAULT_ROOM_IMAGE, DEFAULT_ROOM_IMAGE]
  },
  {
    id: '6',
    number: '501',
    type: 'Penthouse',
    status: 'available',
    price: 500,
    amenities: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Jacuzzi', 'Balcony', 'Butler Service'],
    description: 'Ultra-luxurious penthouse with stunning views',
    capacity: 4,
    floor: 5,
    images: [DEFAULT_ROOM_IMAGE, DEFAULT_ROOM_IMAGE, DEFAULT_ROOM_IMAGE, DEFAULT_ROOM_IMAGE, DEFAULT_ROOM_IMAGE]
  },
  {
    id: '7',
    number: '202',
    type: 'Ocean View',
    status: 'available',
    price: 220,
    amenities: ['WiFi', 'TV', 'AC', 'Balcony', 'Ocean View'],
    description: 'Beautiful room with panoramic ocean views',
    capacity: 2,
    floor: 2,
    images: [DEFAULT_ROOM_IMAGE, DEFAULT_ROOM_IMAGE, DEFAULT_ROOM_IMAGE]
  },
  {
    id: '8',
    number: '302',
    type: 'City View',
    status: 'available',
    price: 170,
    amenities: ['WiFi', 'TV', 'AC', 'Balcony', 'City View'],
    description: 'Room with stunning city skyline views',
    capacity: 2,
    floor: 3,
    images: [DEFAULT_ROOM_IMAGE, DEFAULT_ROOM_IMAGE]
  }
]

export function getRooms(): Room[] {
  const stored = localStorage.getItem('rooms')
  if (stored) {
    const rooms = JSON.parse(stored)
    // Ensure all rooms have images array if they don't have one
    return rooms.map((room: Room) => {
      if (!room.images && !room.image) {
        // Add default placeholder image if room has no images at all
        room.images = [DEFAULT_ROOM_IMAGE]
      } else if (!room.images && room.image) {
        // Convert single image to images array
        room.images = [room.image]
      }
      return room
    })
  }
  localStorage.setItem('rooms', JSON.stringify(DEFAULT_ROOMS))
  return DEFAULT_ROOMS
}

export function saveRooms(rooms: Room[]): void {
  localStorage.setItem('rooms', JSON.stringify(rooms))
}

export function getRoomById(id: string): Room | null {
  const rooms = getRooms()
  return rooms.find(r => r.id === id) || null
}

export function createRoom(room: Omit<Room, 'id'>): Room {
  const rooms = getRooms()
  const newRoom: Room = {
    ...room,
    id: Date.now().toString()
  }
  rooms.push(newRoom)
  saveRooms(rooms)
  return newRoom
}

export function updateRoom(id: string, updates: Partial<Room>): Room | null {
  const rooms = getRooms()
  const index = rooms.findIndex(r => r.id === id)
  if (index === -1) return null
  rooms[index] = { ...rooms[index], ...updates }
  saveRooms(rooms)
  return rooms[index]
}

export function deleteRoom(id: string): boolean {
  const rooms = getRooms()
  const filtered = rooms.filter(r => r.id !== id)
  if (filtered.length === rooms.length) return false
  saveRooms(filtered)
  return true
}

