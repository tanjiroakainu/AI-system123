<template>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
    <!-- User Role Distribution -->
    <div class="bg-white rounded-lg shadow p-6">
      <h3 class="text-lg font-semibold text-gray-900 mb-4">User Role Distribution</h3>
      <div class="space-y-4">
        <div
          v-for="(item, index) in userRoleData"
          :key="index"
          class="flex items-center"
        >
          <div class="w-32 text-sm font-medium text-gray-700 capitalize">{{ item.label }}</div>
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

    <!-- Payment Status Chart -->
    <div class="bg-white rounded-lg shadow p-6">
      <h3 class="text-lg font-semibold text-gray-900 mb-4">Payment Status</h3>
      <div class="space-y-4">
        <div
          v-for="(item, index) in paymentStatusData"
          :key="index"
          class="flex items-center"
        >
          <div class="w-24 text-sm font-medium text-gray-700 capitalize">{{ item.label }}</div>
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

    <!-- Payment Method Chart -->
    <div class="bg-white rounded-lg shadow p-6">
      <h3 class="text-lg font-semibold text-gray-900 mb-4">Payment Methods</h3>
      <div class="space-y-4">
        <div
          v-for="(item, index) in paymentMethodData"
          :key="index"
          class="flex items-center"
        >
          <div class="w-24 text-sm font-medium text-gray-700 capitalize">{{ item.label }}</div>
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

    <!-- User Registration Trend Chart (Line Graph) -->
    <div class="bg-white rounded-lg shadow p-6">
      <h3 class="text-lg font-semibold text-gray-900 mb-4">User Registration Trend</h3>
      <div class="relative h-64">
        <svg class="w-full h-full" viewBox="0 0 400 200" preserveAspectRatio="none">
          <defs>
            <linearGradient id="userGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" style="stop-color:#8B5CF6;stop-opacity:0.3" />
              <stop offset="100%" style="stop-color:#8B5CF6;stop-opacity:0" />
            </linearGradient>
          </defs>
          <g v-if="userTrendData.length > 0">
            <!-- Grid lines -->
            <line
              v-for="i in 5"
              :key="`grid-user-${i}`"
              :x1="0"
              :y1="(i * 200) / 5"
              :x2="400"
              :y2="(i * 200) / 5"
              stroke="#E5E7EB"
              stroke-width="1"
            />
            <!-- Area fill -->
            <path
              :d="userAreaPath"
              fill="url(#userGradient)"
            />
            <!-- Line -->
            <path
              :d="userLinePath"
              fill="none"
              stroke="#8B5CF6"
              stroke-width="3"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <!-- Data points -->
            <circle
              v-for="(point, index) in userTrendData"
              :key="`user-point-${index}`"
              :cx="point.x"
              :cy="point.y"
              r="4"
              fill="#8B5CF6"
              stroke="white"
              stroke-width="2"
            />
            <!-- Labels -->
            <text
              v-for="(point, index) in userTrendData"
              :key="`user-label-${index}`"
              :x="point.x"
              :y="point.y - 8"
              text-anchor="middle"
              class="text-xs font-semibold fill-purple-600"
            >
              {{ point.value }}
            </text>
            <!-- X-axis labels -->
            <text
              v-for="(point, index) in userTrendData"
              :key="`user-date-${index}`"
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

    <!-- Reservation Overview -->
    <div class="bg-white rounded-lg shadow p-6">
      <h3 class="text-lg font-semibold text-gray-900 mb-4">Reservation Overview</h3>
      <div class="space-y-6">
        <div>
          <div class="flex justify-between mb-2">
            <span class="text-sm text-gray-600">Total Reservations</span>
            <span class="text-lg font-bold text-blue-600">{{ totalReservations }}</span>
          </div>
          <div class="flex justify-between mb-2">
            <span class="text-sm text-gray-600">Total Revenue (Estimated)</span>
            <span class="text-lg font-bold text-green-600">₱{{ totalRevenue }}</span>
          </div>
          <div class="flex justify-between mb-2">
            <span class="text-sm text-gray-600">Paid Reservations</span>
            <span class="text-lg font-bold text-purple-600">{{ paidReservations }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-sm text-gray-600">Unpaid Reservations</span>
            <span class="text-lg font-bold text-red-600">{{ unpaidReservations }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { getUsers } from '@/utils/auth'
import { getReservations } from '@/utils/reservations'

const users = computed(() => getUsers())
const reservations = computed(() => getReservations())

const userRoleData = computed(() => {
  const total = users.value.length
  if (total === 0) return []

  const admin = users.value.filter(u => u.role === 'admin').length
  const staff = users.value.filter(u => u.role === 'staff').length
  const client = users.value.filter(u => u.role === 'client').length

  return [
    {
      label: 'Admin',
      value: admin,
      percentage: Math.round((admin / total) * 100),
      color: 'bg-red-500'
    },
    {
      label: 'Staff',
      value: staff,
      percentage: Math.round((staff / total) * 100),
      color: 'bg-blue-500'
    },
    {
      label: 'Client',
      value: client,
      percentage: Math.round((client / total) * 100),
      color: 'bg-green-500'
    }
  ]
})

const paymentStatusData = computed(() => {
  const total = reservations.value.length
  if (total === 0) return []

  const paid = reservations.value.filter(r => r.paymentStatus === 'paid').length
  const unpaid = reservations.value.filter(r => r.paymentStatus === 'unpaid' || !r.paymentStatus).length

  return [
    {
      label: 'Paid',
      value: paid,
      percentage: Math.round((paid / total) * 100),
      color: 'bg-green-500'
    },
    {
      label: 'Unpaid',
      value: unpaid,
      percentage: Math.round((unpaid / total) * 100),
      color: 'bg-red-500'
    }
  ]
})

const paymentMethodData = computed(() => {
  const total = reservations.value.length
  if (total === 0) return []

  const gcash = reservations.value.filter(r => r.paymentMethod === 'gcash').length
  const cash = reservations.value.filter(r => r.paymentMethod === 'cash').length

  return [
    {
      label: 'GCash',
      value: gcash,
      percentage: gcash > 0 ? Math.round((gcash / total) * 100) : 0,
      color: 'bg-blue-500'
    },
    {
      label: 'Cash',
      value: cash,
      percentage: cash > 0 ? Math.round((cash / total) * 100) : 0,
      color: 'bg-green-500'
    }
  ]
})

const totalReservations = computed(() => reservations.value.length)

const totalRevenue = computed(() => {
  return reservations.value
    .filter(r => r.paymentStatus === 'paid')
    .reduce((sum, r) => sum + r.totalPrice, 0)
})

const paidReservations = computed(() => {
  return reservations.value.filter(r => r.paymentStatus === 'paid').length
})

const unpaidReservations = computed(() => {
  return reservations.value.filter(r => r.paymentStatus === 'unpaid' || !r.paymentStatus).length
})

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

// User registration trend over last 7 days
const userTrendData = computed(() => {
  const days = getLast7Days()
  const maxUsers = Math.max(
    1,
    ...days.map(day => {
      return users.value.filter(u => {
        const userDate = new Date(u.createdAt).toISOString().split('T')[0]
        return userDate === day
      }).length
    })
  )

  return days.map((day, index) => {
    const count = users.value.filter(u => {
      const userDate = new Date(u.createdAt).toISOString().split('T')[0]
      return userDate === day
    }).length

    const x = 50 + (index * (300 / (days.length - 1 || 1)))
    const y = 180 - ((count / maxUsers) * 160)

    return {
      x,
      y: Math.max(20, Math.min(180, y)),
      value: count,
      label: new Date(day).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    }
  })
})

const userLinePath = computed(() => {
  if (userTrendData.value.length === 0) return ''
  const first = userTrendData.value[0]
  const rest = userTrendData.value.slice(1).map(p => `L ${p.x},${p.y}`).join(' ')
  return `M ${first.x},${first.y} ${rest}`
})

const userAreaPath = computed(() => {
  if (userTrendData.value.length === 0) return ''
  const first = userTrendData.value[0]
  const last = userTrendData.value[userTrendData.value.length - 1]
  const points = userTrendData.value.map(p => `${p.x},${p.y}`).join(' ')
  return `M ${first.x},200 L ${points.replace(/\s/g, ' L ')} L ${last.x},200 Z`
})
</script>

