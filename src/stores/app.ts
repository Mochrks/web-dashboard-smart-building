import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAppStore = defineStore('app', () => {
  // Sidebar state
  const sidebarCollapsed = ref(false)
  const mobileSidebarOpen = ref(false)

  // Search & Command palette
  const searchOpen = ref(false)
  const commandPaletteOpen = ref(false)

  // Notifications
  const notifications = ref([
    {
      id: 1,
      title: 'Maintenance Alert',
      message: 'HVAC Unit #3 requires inspection',
      type: 'warning',
      time: '5 min ago',
      read: false,
    },
    {
      id: 2,
      title: 'Lease Expiring',
      message: 'Unit 4B lease expires in 7 days',
      type: 'danger',
      time: '15 min ago',
      read: false,
    },
    {
      id: 3,
      title: 'Payment Received',
      message: '$3,500 from tenant John Smith',
      type: 'success',
      time: '1 hr ago',
      read: false,
    },
    {
      id: 4,
      title: 'New Booking',
      message: 'Conference Room A reserved',
      type: 'info',
      time: '2 hrs ago',
      read: true,
    },
    {
      id: 5,
      title: 'Security Alert',
      message: 'Access card #1247 used after hours',
      type: 'warning',
      time: '3 hrs ago',
      read: true,
    },
  ])

  const unreadCount = computed(
    () => notifications.value.filter((n) => !n.read).length
  )

  // Theme
  const isDarkMode = ref(localStorage.getItem('theme') !== 'light')

  // Loading states
  const isPageLoading = ref(false)

  // User
  const currentUser = ref({
    name: 'Alexander Mitchell',
    role: 'Building Manager',
    avatar: 'AM',
    email: 'a.mitchell@nexusproperty.com',
  })

  // Actions
  function toggleSidebar() {
    sidebarCollapsed.value = !sidebarCollapsed.value
  }

  function toggleMobileSidebar() {
    mobileSidebarOpen.value = !mobileSidebarOpen.value
  }

  function closeMobileSidebar() {
    mobileSidebarOpen.value = false
  }

  function toggleSearch() {
    searchOpen.value = !searchOpen.value
  }

  function toggleCommandPalette() {
    commandPaletteOpen.value = !commandPaletteOpen.value
  }

  function markNotificationRead(id: number) {
    const notification = notifications.value.find((n) => n.id === id)
    if (notification) notification.read = true
  }

  function markAllNotificationsRead() {
    notifications.value.forEach((n) => (n.read = true))
  }

  function toggleTheme() {
    isDarkMode.value = !isDarkMode.value
    localStorage.setItem('theme', isDarkMode.value ? 'dark' : 'light')
  }

  return {
    sidebarCollapsed,
    mobileSidebarOpen,
    searchOpen,
    commandPaletteOpen,
    notifications,
    unreadCount,
    isDarkMode,
    isPageLoading,
    currentUser,
    toggleSidebar,
    toggleMobileSidebar,
    closeMobileSidebar,
    toggleSearch,
    toggleCommandPalette,
    markNotificationRead,
    markAllNotificationsRead,
    toggleTheme,
  }
})
