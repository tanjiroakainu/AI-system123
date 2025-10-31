<template>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
    <!-- Reservation Trend Chart (Line Graph) -->
    <div class="bg-white rounded-lg shadow p-6">
      <h3 class="text-lg font-semibold text-gray-900 mb-4">Reservations Trend</h3>
      <div class="relative h-64">
        <svg class="w-full h-full" viewBox="0 0 400 200" preserveAspectRatio="none">
          <!-- Grid lines -->
          <defs>
            <linearGradient id="reservationGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" style="stop-color:#22c55e;stop-opacity:0.3" />
              <stop offset="100%" style="stop-color:#22c55e;stop-opacity:0" />
            </linearGradient>
          </defs>
          <g v-if="reservationTrendData.length > 0">
            <!-- Grid lines -->
            <line
              v-for="i in 5"
              :key="`grid-${i}`"
              :x1="0"
              :y1="(i * 200) / 5"
              :x2="400"
              :y2="(i * 200) / 5"
              stroke="#E5E7EB"
              stroke-width="1"
            />
            <!-- Area fill -->
            <path
              :d="reservationAreaPath"
              fill="url(#reservationGradient)"
            />
            <!-- Line -->
            <path
              :d="reservationLinePath"
              fill="none"
              stroke="#22c55e"
              stroke-width="3"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <!-- Data points -->
            <circle
              v-for="(point, index) in reservationTrendData"
              :key="`point-${index}`"
              :cx="point.x"
              :cy="point.y"
              r="4"
              fill="#22c55e"
              stroke="white"
              stroke-width="2"
            />
            <!-- Labels -->
            <text
              v-for="(point, index) in reservationTrendData"
              :key="`label-${index}`"
              :x="point.x"
              :y="point.y - 8"
              text-anchor="middle"
              class="text-xs font-semibold fill-halloween-green-600"
            >
              {{ point.value }}
            </text>
            <!-- X-axis labels -->
            <text
              v-for="(point, index) in reservationTrendData"
              :key="`date-${index}`"
              :x="point.x"
              :y="195"
              text-anchor="middle"
              class="text-xs fill-gray-600"
            >
              {{ point.label }}
            </text>
          </g>
          <text v-else x="200" y="100" text-anchor="middle" class="text-gray-400">No data available</text>
        </svg>
      </div>
    </div>

    <!-- Revenue Trend Chart (Line Graph) -->
    <div class="bg-white rounded-lg shadow p-6">
      <h3 class="text-lg font-semibold text-gray-900 mb-4">Revenue Trend</h3>
      <div class="relative h-64">
        <svg class="w-full h-full" viewBox="0 0 400 200" preserveAspectRatio="none">
          <defs>
            <linearGradient id="revenueGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" style="stop-color:#10B981;stop-opacity:0.3" />
              <stop offset="100%" style="stop-color:#10B981;stop-opacity:0" />
            </linearGradient>
          </defs>
          <g v-if="revenueTrendData.length > 0">
            <!-- Grid lines -->
            <line
              v-for="i in 5"
              :key="`grid-rev-${i}`"
              :x1="0"
              :y1="(i * 200) / 5"
              :x2="400"
              :y2="(i * 200) / 5"
              stroke="#E5E7EB"
              stroke-width="1"
            />
            <!-- Area fill -->
            <path
              :d="revenueAreaPath"
              fill="url(#revenueGradient)"
            />
            <!-- Line -->
            <path
              :d="revenueLinePath"
              fill="none"
              stroke="#10B981"
              stroke-width="3"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <!-- Data points -->
            <circle
              v-for="(point, index) in revenueTrendData"
              :key="`rev-point-${index}`"
              :cx="point.x"
              :cy="point.y"
              r="4"
              fill="#10B981"
              stroke="white"
              stroke-width="2"
            />
            <!-- Labels -->
            <text
              v-for="(point, index) in revenueTrendData"
              :key="`rev-label-${index}`"
              :x="point.x"
              :y="point.y - 8"
              text-anchor="middle"
              class="text-xs font-semibold fill-green-600"
            >
              ₱{{ point.displayValue }}
            </text>
            <!-- X-axis labels -->
            <text
              v-for="(point, index) in revenueTrendData"
              :key="`rev-date-${index}`"
              :x="point.x"
              :y="195"
              text-anchor="middle"
              class="text-xs fill-gray-600"
            >
              {{ point.label }}
            </text>
          </g>
          <text v-else x="200" y="100" text-anchor="middle" class="text-gray-400">No data available</text>
        </svg>
      </div>
    </div>

    <!-- Room Status Distribution (Bar Chart) -->
    <div class="bg-white rounded-lg shadow p-6">
      <h3 class="text-lg font-semibold text-gray-900 mb-4">Room Status Distribution</h3>
      <div class="space-y-4">
        <div
          v-for="(item, index) in roomStatusData"
          :key="index"
          class="flex items-center"
        >
          <div class="w-24 text-sm font-medium text-gray-700">{{ item.label }}</div>
          <div class="flex-1 ml-4 relative">
            <div class="relative h-8 bg-gray-200 rounded-lg overflow-hidden">
              <div
                :class="item.color"
                :style="{ width: `${Math.max(item.percentage, 2)}%` }"
                class="h-full rounded-lg transition-all duration-500"
              >
              </div>
              <!-- Always show text outside the bar for visibility -->
              <span 
                class="absolute right-2 top-1/2 -translate-y-1/2 text-xs font-bold"
                :class="item.percentage > 5 ? 'text-white' : 'text-gray-800'"
              >{{ item.value }} ({{ item.percentage }}%)</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Reservation Status Chart (Bar Chart) -->
    <div class="bg-white rounded-lg shadow p-6">
      <h3 class="text-lg font-semibold text-gray-900 mb-4">Reservation Status</h3>
      <div class="space-y-4">
        <div
          v-for="(item, index) in reservationStatusData"
          :key="index"
          class="flex items-center"
        >
          <div class="w-32 text-sm font-medium text-gray-700">{{ item.label }}</div>
          <div class="flex-1 ml-4 relative">
            <div class="relative h-8 bg-gray-200 rounded-lg overflow-hidden">
              <div
                :class="item.color"
                :style="{ width: `${Math.max(item.percentage, 2)}%` }"
                class="h-full rounded-lg transition-all duration-500"
              >
              </div>
              <!-- Always show text outside the bar for visibility -->
              <span 
                class="absolute right-2 top-1/2 -translate-y-1/2 text-xs font-bold"
                :class="item.percentage > 5 ? 'text-white' : 'text-gray-800'"
              >{{ item.value }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { getRooms } from '@/utils/rooms'
import { getReservations } from '@/utils/reservations'

const rooms = computed(() => getRooms())
const reservations = computed(() => getReservations())

// Generate last 7 days for trend chart
function getLast7Days() {
  const days = []
  for (let i = 6; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)
    days.push(date.toISOString().split('T')[0])
  }
  return days
}

// Reservation trend over last 7 days
const reservationTrendData = computed(() => {
  const days = getLast7Days()
  const maxReservations = Math.max(
    1,
    ...days.map(day => {
      return reservations.value.filter(r => {
        const resDate = new Date(r.createdAt).toISOString().split('T')[0]
        return resDate === day
      }).length
    })
  )

  return days.map((day, index) => {
    const count = reservations.value.filter(r => {
      const resDate = new Date(r.createdAt).toISOString().split('T')[0]
      return resDate === day
    }).length

    const x = 50 + (index * (300 / (days.length - 1 || 1)))
    const y = 180 - ((count / maxReservations) * 160)

    return {
      x,
      y: Math.max(20, Math.min(180, y)),
      value: count,
      label: new Date(day).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    }
  })
})

const reservationLinePath = computed(() => {
  if (reservationTrendData.value.length === 0) return ''
  const first = reservationTrendData.value[0]
  const rest = reservationTrendData.value.slice(1).map(p => `L ${p.x},${p.y}`).join(' ')
  return `M ${first.x},${first.y} ${rest}`
})

const reservationAreaPath = computed(() => {
  if (reservationTrendData.value.length === 0) return ''
  const first = reservationTrendData.value[0]
  const last = reservationTrendData.value[reservationTrendData.value.length - 1]
  const points = reservationTrendData.value.map(p => `${p.x},${p.y}`).join(' ')
  return `M ${first.x},200 L ${points.replace(/\s/g, ' L ')} L ${last.x},200 Z`
})

// Revenue trend over last 7 days
const revenueTrendData = computed(() => {
  const days = getLast7Days()
  const dayRevenue = days.map(day => {
    return reservations.value
      .filter(r => {
        const resDate = new Date(r.createdAt).toISOString().split('T')[0]
        return resDate === day && r.paymentStatus === 'paid'
      })
      .reduce((sum, r) => sum + r.totalPrice, 0)
  })
  
  const maxRevenue = Math.max(1, ...dayRevenue)

  return days.map((day, index) => {
    const revenue = dayRevenue[index]
    const x = 50 + (index * (300 / (days.length - 1 || 1)))
    const y = 180 - ((revenue / maxRevenue) * 160)

    return {
      x,
      y: Math.max(20, Math.min(180, y)),
      value: revenue,
      displayValue: revenue >= 1000 ? `${(revenue / 1000).toFixed(1)}k` : revenue.toString(),
      label: new Date(day).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    }
  })
})

const revenueLinePath = computed(() => {
  if (revenueTrendData.value.length === 0) return ''
  const first = revenueTrendData.value[0]
  const rest = revenueTrendData.value.slice(1).map(p => `L ${p.x},${p.y}`).join(' ')
  return `M ${first.x},${first.y} ${rest}`
})

const revenueAreaPath = computed(() => {
  if (revenueTrendData.value.length === 0) return ''
  const first = revenueTrendData.value[0]
  const last = revenueTrendData.value[revenueTrendData.value.length - 1]
  const points = revenueTrendData.value.map(p => `${p.x},${p.y}`).join(' ')
  return `M ${first.x},200 L ${points.replace(/\s/g, ' L ')} L ${last.x},200 Z`
})

const roomStatusData = computed(() => {
  const total = rooms.value.length
  if (total === 0) return []

  const available = rooms.value.filter(r => r.status === 'available').length
  const reserved = rooms.value.filter(r => r.status === 'reserved').length
  const occupied = rooms.value.filter(r => r.status === 'occupied').length
  const maintenance = rooms.value.filter(r => r.status === 'maintenance').length

  return [
    {
      label: 'Available',
      value: available,
      percentage: Math.round((available / total) * 100),
      color: 'bg-green-500'
    },
    {
      label: 'Reserved',
      value: reserved,
      percentage: Math.round((reserved / total) * 100),
      color: 'bg-blue-500'
    },
    {
      label: 'Occupied',
      value: occupied,
      percentage: Math.round((occupied / total) * 100),
      color: 'bg-red-500'
    },
    {
      label: 'Maintenance',
      value: maintenance,
      percentage: Math.round((maintenance / total) * 100),
      color: 'bg-yellow-500'
    }
  ]
})

const reservationStatusData = computed(() => {
  const total = reservations.value.length
  if (total === 0) return []

  const pending = reservations.value.filter(r => r.status === 'pending').length
  const confirmed = reservations.value.filter(r => r.status === 'confirmed').length
  const cancelled = reservations.value.filter(r => r.status === 'cancelled').length

  return [
    {
      label: 'Pending',
      value: pending,
      percentage: Math.round((pending / total) * 100),
      color: 'bg-yellow-500'
    },
    {
      label: 'Confirmed',
      value: confirmed,
      percentage: Math.round((confirmed / total) * 100),
      color: 'bg-green-500'
    },
    {
      label: 'Cancelled',
      value: cancelled,
      percentage: Math.round((cancelled / total) * 100),
      color: 'bg-red-500'
    }
  ]
})
</script>

