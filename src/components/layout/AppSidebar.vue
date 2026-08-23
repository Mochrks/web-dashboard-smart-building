<template>
  <div class="flex flex-col h-full">
    <!-- Logo Section -->
    <div
      class="flex items-center border-b border-border flex-shrink-0 transition-all duration-300 relative"
      :class="
        store.sidebarCollapsed ? 'justify-center px-0 py-5' : 'gap-3 px-4 py-5'
      "
    >
      <div
        v-if="!store.sidebarCollapsed"
        class="w-9 h-9 rounded-lg bg-accent flex items-center justify-center flex-shrink-0"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#0F1115"
          stroke-width="2.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      </div>
      <div v-if="!store.sidebarCollapsed" class="flex-1 overflow-hidden">
        <h1 class="text-sm font-bold text-text-primary tracking-tight truncate">
          NexusProperty
        </h1>
        <p class="text-[11px] text-text-muted truncate">Smart Building OS</p>
      </div>

      <button
        class="hidden lg:flex btn-ghost btn-icon p-1.5"
        @click="store.toggleSidebar"
        aria-label="Toggle sidebar"
      >
        <PanelLeftClose v-if="!store.sidebarCollapsed" :size="16" />
        <PanelLeftOpen v-else :size="20" />
      </button>
    </div>

    <!-- Navigation -->
    <nav
      class="flex-1 py-4 space-y-6 transition-all duration-300 overflow-y-auto"
      :class="store.sidebarCollapsed ? 'px-2' : 'px-3'"
      @scroll="hideTooltip"
    >
      <div v-for="group in menuGroups" :key="group.label">
        <p
          v-if="!store.sidebarCollapsed"
          class="px-3 mb-2 text-[10px] font-semibold uppercase tracking-widest text-text-muted"
        >
          {{ group.label }}
        </p>
        <div v-else class="w-8 mx-auto mb-2 border-t border-border" />

        <ul class="space-y-0.5">
          <li v-for="item in group.items" :key="item.path">
            <router-link
              :to="item.path"
              class="flex items-center rounded-lg text-sm font-medium transition-all duration-200 group"
              :class="[
                store.sidebarCollapsed
                  ? 'justify-center w-10 h-10 mx-auto'
                  : 'gap-3 px-3 py-2.5 w-full',
                isActive(item.path)
                  ? 'bg-accent/10 text-accent border border-accent/20'
                  : 'text-text-secondary hover:bg-bg-hover hover:text-text-primary border border-transparent',
              ]"
              @click="handleNavigate"
              @mouseenter="showTooltip($event, item.title)"
              @mouseleave="hideTooltip"
            >
              <div class="relative flex items-center justify-center">
                <component
                  :is="getIcon(item.icon)"
                  :size="18"
                  class="flex-shrink-0"
                />
                <!-- Mini indicator badge when collapsed -->
                <span
                  v-if="item.badge && store.sidebarCollapsed"
                  class="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full border border-bg-card"
                  :class="
                    item.badgeType === 'danger' ? 'bg-danger' : 'bg-accent'
                  "
                />
              </div>
              <span v-if="!store.sidebarCollapsed" class="truncate">{{
                item.title
              }}</span>
              <span
                v-if="item.badge && !store.sidebarCollapsed"
                class="ml-auto text-[11px] font-semibold px-2 py-0.5 rounded-full"
                :class="
                  item.badgeType === 'danger'
                    ? 'bg-danger-muted text-danger'
                    : 'bg-accent-muted text-accent'
                "
              >
                {{ item.badge }}
              </span>
            </router-link>
          </li>
        </ul>
      </div>
    </nav>

    <!-- User Section -->
    <div class="border-t border-border p-3 flex-shrink-0">
      <div
        class="relative flex items-center rounded-lg hover:bg-bg-hover transition-colors cursor-pointer"
        :class="[
          store.sidebarCollapsed
            ? 'justify-center px-0 py-2'
            : 'gap-3 px-3 py-2.5',
          showUserMenu ? 'bg-bg-hover' : '',
        ]"
        @click="showUserMenu = !showUserMenu"
      >
        <div
          class="avatar bg-accent/20 text-accent text-xs flex items-center justify-center"
        >
          {{ store.currentUser.avatar }}
        </div>
        <div v-if="!store.sidebarCollapsed" class="flex-1 min-w-0">
          <p class="text-sm font-medium text-text-primary truncate">
            {{ store.currentUser.name }}
          </p>
          <p class="text-[11px] text-text-muted truncate">
            {{ store.currentUser.role }}
          </p>
        </div>
        <div v-if="!store.sidebarCollapsed" class="text-text-muted">
          <ChevronUp :size="14" v-if="showUserMenu" />
          <ChevronDown :size="14" v-else />
        </div>

        <!-- User Menu Popup -->
        <Transition name="page">
          <div
            v-if="showUserMenu"
            class="absolute bottom-[calc(100%+8px)] bg-bg-card border border-border rounded-lg shadow-elevated overflow-hidden z-50 py-1"
            :class="store.sidebarCollapsed ? 'left-0 w-48' : 'left-0 right-0'"
          >
            <router-link
              to="/settings"
              class="flex items-center gap-2 px-3 py-2 text-sm text-text-secondary hover:text-text-primary hover:bg-bg-hover transition-colors w-full"
              @click.stop="showUserMenu = false"
            >
              <Settings :size="14" />
              Account Settings
            </router-link>
            <div class="my-1 border-t border-border"></div>
            <button
              class="flex items-center gap-2 px-3 py-2 text-sm text-danger hover:bg-danger-muted transition-colors w-full text-left"
              @click.stop="handleLogout"
            >
              <LogOut :size="14" />
              Logout
            </button>
          </div>
        </Transition>
      </div>
    </div>
  </div>

  <!-- Teleported Body-level Tooltip (avoids any overflow clipping by scroll container) -->
  <Teleport to="body">
    <Transition name="page">
      <div
        v-if="activeTooltip"
        class="fixed z-[9999] px-3 py-1.5 bg-bg-elevated text-text-primary border border-border rounded-md text-xs font-medium pointer-events-none shadow-elevated flex items-center"
        :style="{
          left: `${activeTooltip.x}px`,
          top: `${activeTooltip.y}px`,
          transform: 'translateY(-50%)',
        }"
      >
        <div
          class="absolute -left-1.5 top-1/2 -translate-y-1/2 border-y-4 border-y-transparent border-r-6 border-r-border w-0 h-0"
        />
        <div
          class="absolute -left-1 top-1/2 -translate-y-1/2 border-y-4 border-y-transparent border-r-6 border-r-bg-elevated w-0 h-0"
        />
        {{ activeTooltip.text }}
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
  import { ref } from 'vue'
  import { useRoute } from 'vue-router'
  import { useAppStore } from '@/stores/app'
  import {
    LayoutDashboard,
    Building2,
    DoorOpen,
    Map,
    Users,
    Receipt,
    CreditCard,
    TrendingDown,
    BarChart3,
    Wrench,
    ClipboardList,
    Cpu,
    Shield,
    PieChart,
    FileText,
    CalendarCheck,
    MessageSquare,
    Bell,
    UserCog,
    Settings,
    ChevronDown,
    ChevronUp,
    LogOut,
    PanelLeftClose,
    PanelLeftOpen,
  } from 'lucide-vue-next'
  import type { Component } from 'vue'

  const emit = defineEmits(['navigate'])

  function handleNavigate() {
    hideTooltip()
    emit('navigate')
  }

  const route = useRoute()
  const store = useAppStore()

  const showUserMenu = ref(false)

  function handleLogout() {
    showUserMenu.value = false
    // Logic for logout goes here
    console.log('Logging out...')
  }

  // Tooltip positioning state
  const activeTooltip = ref<{ text: string; x: number; y: number } | null>(null)

  function showTooltip(e: MouseEvent, text: string) {
    if (!store.sidebarCollapsed) return
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
    activeTooltip.value = {
      text,
      x: rect.right + 12,
      y: rect.top + rect.height / 2,
    }
  }

  function hideTooltip() {
    activeTooltip.value = null
  }

  const iconMap: Record<string, Component> = {
    LayoutDashboard,
    Building2,
    DoorOpen,
    Map,
    Users,
    Receipt,
    CreditCard,
    TrendingDown,
    BarChart3,
    Wrench,
    ClipboardList,
    Cpu,
    Shield,
    PieChart,
    FileText,
    CalendarCheck,
    MessageSquare,
    Bell,
    UserCog,
    Settings,
  }

  function getIcon(name: string): Component {
    return iconMap[name] || LayoutDashboard
  }

  function isActive(path: string): boolean {
    return route.path === path
  }

  interface MenuItem {
    title: string
    path: string
    icon: string
    badge?: string | number
    badgeType?: string
  }

  interface MenuGroup {
    label: string
    items: MenuItem[]
  }

  const menuGroups: MenuGroup[] = [
    {
      label: 'Main',
      items: [
        { title: 'Dashboard', path: '/dashboard', icon: 'LayoutDashboard' },
      ],
    },
    {
      label: 'Property',
      items: [
        { title: 'Properties', path: '/properties', icon: 'Building2' },
        { title: 'Units', path: '/units', icon: 'DoorOpen' },
        { title: 'Floor Plans', path: '/floor-plans', icon: 'Map' },
        { title: 'Tenants', path: '/tenants', icon: 'Users' },
      ],
    },
    {
      label: 'Finance',
      items: [
        { title: 'Rent Management', path: '/rent-management', icon: 'Receipt' },
        {
          title: 'Payments',
          path: '/payments',
          icon: 'CreditCard',
          badge: '3',
          badgeType: 'accent',
        },
        { title: 'Expenses', path: '/expenses', icon: 'TrendingDown' },
        {
          title: 'Financial Analytics',
          path: '/financial-analytics',
          icon: 'BarChart3',
        },
      ],
    },
    {
      label: 'Operations',
      items: [
        {
          title: 'Maintenance',
          path: '/maintenance',
          icon: 'Wrench',
          badge: '5',
          badgeType: 'danger',
        },
        { title: 'Work Orders', path: '/work-orders', icon: 'ClipboardList' },
        { title: 'Smart Building', path: '/smart-building', icon: 'Cpu' },
        { title: 'Security Center', path: '/security', icon: 'Shield' },
      ],
    },
    {
      label: 'Leasing',
      items: [
        { title: 'Occupancy Analytics', path: '/occupancy', icon: 'PieChart' },
        { title: 'Lease Management', path: '/leases', icon: 'FileText' },
        { title: 'Bookings', path: '/bookings', icon: 'CalendarCheck' },
      ],
    },
    {
      label: 'Communication',
      items: [
        {
          title: 'Messages',
          path: '/messages',
          icon: 'MessageSquare',
          badge: '12',
          badgeType: 'accent',
        },
        { title: 'Notifications', path: '/notifications', icon: 'Bell' },
      ],
    },
    {
      label: 'Administration',
      items: [
        { title: 'Staff & Vendors', path: '/staff', icon: 'UserCog' },
        { title: 'Settings', path: '/settings', icon: 'Settings' },
      ],
    },
  ]
</script>
