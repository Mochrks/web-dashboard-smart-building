import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/dashboard',
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: () => import('@/pages/DashboardPage.vue'),
    meta: { title: 'Dashboard', group: 'MAIN', icon: 'LayoutDashboard' },
  },
  {
    path: '/properties',
    name: 'Properties',
    component: () => import('@/pages/PropertiesPage.vue'),
    meta: { title: 'Properties', group: 'PROPERTY', icon: 'Building2' },
  },
  {
    path: '/units',
    name: 'Units',
    component: () => import('@/pages/UnitsPage.vue'),
    meta: { title: 'Units', group: 'PROPERTY', icon: 'DoorOpen' },
  },
  {
    path: '/floor-plans',
    name: 'FloorPlans',
    component: () => import('@/pages/FloorPlansPage.vue'),
    meta: { title: 'Floor Plans', group: 'PROPERTY', icon: 'Map' },
  },
  {
    path: '/tenants',
    name: 'Tenants',
    component: () => import('@/pages/TenantsPage.vue'),
    meta: { title: 'Tenants', group: 'PROPERTY', icon: 'Users' },
  },
  {
    path: '/rent-management',
    name: 'RentManagement',
    component: () => import('@/pages/RentManagementPage.vue'),
    meta: { title: 'Rent Management', group: 'FINANCE', icon: 'Receipt' },
  },
  {
    path: '/payments',
    name: 'Payments',
    component: () => import('@/pages/PaymentsPage.vue'),
    meta: { title: 'Payments', group: 'FINANCE', icon: 'CreditCard' },
  },
  {
    path: '/expenses',
    name: 'Expenses',
    component: () => import('@/pages/ExpensesPage.vue'),
    meta: { title: 'Expenses', group: 'FINANCE', icon: 'TrendingDown' },
  },
  {
    path: '/financial-analytics',
    name: 'FinancialAnalytics',
    component: () => import('@/pages/FinancialAnalyticsPage.vue'),
    meta: { title: 'Financial Analytics', group: 'FINANCE', icon: 'BarChart3' },
  },
  {
    path: '/maintenance',
    name: 'Maintenance',
    component: () => import('@/pages/MaintenancePage.vue'),
    meta: {
      title: 'Maintenance Requests',
      group: 'OPERATIONS',
      icon: 'Wrench',
    },
  },
  {
    path: '/work-orders',
    name: 'WorkOrders',
    component: () => import('@/pages/WorkOrdersPage.vue'),
    meta: { title: 'Work Orders', group: 'OPERATIONS', icon: 'ClipboardList' },
  },
  {
    path: '/smart-building',
    name: 'SmartBuilding',
    component: () => import('@/pages/SmartBuildingPage.vue'),
    meta: { title: 'Smart Building', group: 'OPERATIONS', icon: 'Cpu' },
  },
  {
    path: '/security',
    name: 'Security',
    component: () => import('@/pages/SecurityPage.vue'),
    meta: { title: 'Security Center', group: 'OPERATIONS', icon: 'Shield' },
  },
  {
    path: '/occupancy',
    name: 'Occupancy',
    component: () => import('@/pages/OccupancyPage.vue'),
    meta: { title: 'Occupancy Analytics', group: 'LEASING', icon: 'PieChart' },
  },
  {
    path: '/leases',
    name: 'Leases',
    component: () => import('@/pages/LeasesPage.vue'),
    meta: { title: 'Lease Management', group: 'LEASING', icon: 'FileText' },
  },
  {
    path: '/bookings',
    name: 'Bookings',
    component: () => import('@/pages/BookingsPage.vue'),
    meta: {
      title: 'Booking & Reservations',
      group: 'LEASING',
      icon: 'CalendarCheck',
    },
  },
  {
    path: '/messages',
    name: 'Messages',
    component: () => import('@/pages/MessagesPage.vue'),
    meta: { title: 'Messages', group: 'COMMUNICATION', icon: 'MessageSquare' },
  },
  {
    path: '/notifications',
    name: 'Notifications',
    component: () => import('@/pages/NotificationsPage.vue'),
    meta: { title: 'Notifications', group: 'COMMUNICATION', icon: 'Bell' },
  },
  {
    path: '/staff',
    name: 'Staff',
    component: () => import('@/pages/StaffPage.vue'),
    meta: {
      title: 'Staff & Vendors',
      group: 'ADMINISTRATION',
      icon: 'UserCog',
    },
  },
  {
    path: '/settings',
    name: 'Settings',
    component: () => import('@/pages/SettingsPage.vue'),
    meta: { title: 'Settings', group: 'ADMINISTRATION', icon: 'Settings' },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

router.beforeEach((to) => {
  const title = (to.meta?.title as string) || 'Dashboard'
  document.title = `${title} — NexusProperty`
})

export default router
export { routes }
