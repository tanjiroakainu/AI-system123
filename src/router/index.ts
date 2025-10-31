import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/login',
      name: 'Login',
      component: () => import('@/views/LoginView.vue'),
      meta: { requiresGuest: true }
    },
    {
      path: '/register',
      name: 'Register',
      component: () => import('@/views/RegisterView.vue'),
      meta: { requiresGuest: true }
    },
    {
      path: '/',
      name: 'Home',
      component: () => import('@/views/HomeView.vue')
    },
    {
      path: '/home',
      redirect: '/'
    },
    {
      path: '/dashboard',
      name: 'Dashboard',
      component: () => import('@/views/DashboardView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/admin',
      component: () => import('@/layouts/RoleLayout.vue'),
      meta: { requiresAuth: true, requiresRole: 'admin' },
      children: [
        {
          path: '',
          redirect: '/admin/dashboard'
        },
        {
          path: 'dashboard',
          name: 'AdminDashboard',
          component: () => import('@/roles/admin/AdminDashboard.vue')
        },
        {
          path: 'users',
          name: 'AdminUsers',
          component: () => import('@/roles/admin/AdminUsers.vue')
        },
        {
          path: 'rooms',
          name: 'AdminRooms',
          component: () => import('@/roles/admin/AdminRooms.vue')
        },
        {
          path: 'rooms/:id',
          name: 'AdminRoomDetail',
          component: () => import('@/components/RoomDetailView.vue')
        },
        {
          path: 'categories',
          name: 'AdminCategories',
          component: () => import('@/roles/admin/AdminCategories.vue')
        },
        {
          path: 'reservations',
          name: 'AdminReservations',
          component: () => import('@/roles/admin/AdminReservations.vue')
        },
        {
          path: 'payment-methods',
          name: 'AdminPaymentMethods',
          component: () => import('@/roles/admin/AdminPaymentMethods.vue')
        },
        {
          path: 'chat',
          name: 'AdminChat',
          component: () => import('@/components/CommunityChat.vue')
        }
      ]
    },
    {
      path: '/staff',
      component: () => import('@/layouts/RoleLayout.vue'),
      meta: { requiresAuth: true, requiresRole: 'staff' },
      children: [
        {
          path: '',
          redirect: '/staff/dashboard'
        },
        {
          path: 'dashboard',
          name: 'StaffDashboard',
          component: () => import('@/roles/staff/StaffDashboard.vue')
        },
        {
          path: 'rooms',
          name: 'StaffRooms',
          component: () => import('@/roles/staff/StaffRooms.vue')
        },
        {
          path: 'rooms/:id',
          name: 'StaffRoomDetail',
          component: () => import('@/components/RoomDetailView.vue')
        },
        {
          path: 'chat',
          name: 'StaffChat',
          component: () => import('@/components/CommunityChat.vue')
        }
      ]
    },
    {
      path: '/client',
      component: () => import('@/layouts/RoleLayout.vue'),
      meta: { requiresAuth: true, requiresRole: 'client' },
      children: [
        {
          path: '',
          redirect: '/client/dashboard'
        },
        {
          path: 'dashboard',
          name: 'ClientDashboard',
          component: () => import('@/roles/client/ClientDashboard.vue')
        },
        {
          path: 'rooms',
          name: 'ClientRooms',
          component: () => import('@/roles/client/ClientRooms.vue')
        },
        {
          path: 'rooms/:id',
          name: 'ClientRoomDetail',
          component: () => import('@/components/RoomDetailView.vue')
        },
        {
          path: 'reservations',
          name: 'ClientReservations',
          component: () => import('@/roles/client/ClientReservations.vue')
        },
        {
          path: 'payment',
          name: 'ClientPayment',
          component: () => import('@/roles/client/ClientPayment.vue')
        },
        {
          path: 'chat',
          name: 'ClientChat',
          component: () => import('@/components/CommunityChat.vue')
        }
      ]
    }
  ]
})

router.beforeEach((to, _from, next) => {
  const authStore = useAuthStore()
  authStore.checkAuth()

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    next({ name: 'Login' })
  } else if (to.meta.requiresGuest && authStore.isAuthenticated) {
    const role = authStore.user?.role
    if (role === 'admin') {
      next({ name: 'AdminDashboard' })
    } else if (role === 'staff') {
      next({ name: 'StaffDashboard' })
    } else {
      next({ name: 'ClientDashboard' })
    }
  } else if (to.meta.requiresRole && authStore.user?.role !== to.meta.requiresRole) {
    const role = authStore.user?.role
    if (role === 'admin') {
      next({ name: 'AdminDashboard' })
    } else if (role === 'staff') {
      next({ name: 'StaffDashboard' })
    } else {
      next({ name: 'ClientDashboard' })
    }
  } else {
    next()
  }
})

export default router

