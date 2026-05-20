<template>
  <header
    class="sticky top-0 z-30 flex items-center gap-4 px-4 md:px-6 h-16 border-b border-border bg-bg-card/80 backdrop-blur-xl"
  >
    <!-- Mobile Menu Button -->
    <button
      class="lg:hidden btn-ghost btn-icon"
      @click="store.toggleMobileSidebar"
      aria-label="Toggle menu"
    >
      <Menu :size="20" />
    </button>

    <!-- Sidebar Toggle (Desktop) -->
    <button
      class="hidden lg:flex btn-ghost btn-icon"
      @click="store.toggleSidebar"
      aria-label="Toggle sidebar"
    >
      <PanelLeftClose v-if="!store.sidebarCollapsed" :size="18" />
      <PanelLeftOpen v-else :size="18" />
    </button>

    <!-- Page Title -->
    <div class="flex items-center gap-2">
      <h2 class="text-base font-semibold text-text-primary">
        {{ currentPageTitle }}
      </h2>
    </div>

    <!-- Spacer -->
    <div class="flex-1" />

    <!-- Search -->
    <button
      class="hidden md:flex items-center gap-2 px-3 py-2 rounded-lg bg-bg-card-secondary border border-border text-text-muted text-sm hover:border-border-light transition-colors w-64"
      @click="store.toggleCommandPalette"
    >
      <Search :size="15" />
      <span>Search anything...</span>
      <kbd
        class="ml-auto text-[11px] bg-bg-hover px-1.5 py-0.5 rounded font-mono"
        >⌘K</kbd
      >
    </button>

    <!-- Action Icons -->
    <div class="flex items-center gap-1">
      <!-- Search (Mobile) -->
      <button
        class="md:hidden btn-ghost btn-icon"
        @click="store.toggleCommandPalette"
        aria-label="Search"
      >
        <Search :size="18" />
      </button>

      <!-- Notifications -->
      <div class="relative">
        <button
          class="btn-ghost btn-icon relative"
          @click="showNotifications = !showNotifications"
          aria-label="Notifications"
        >
          <Bell :size="18" />
          <span
            v-if="store.unreadCount > 0"
            class="absolute top-1 right-1 w-4 h-4 rounded-full bg-danger text-[10px] font-bold flex items-center justify-center text-white"
          >
            {{ store.unreadCount }}
          </span>
        </button>

        <!-- Notifications Dropdown -->
        <Transition name="page">
          <div
            v-if="showNotifications"
            class="absolute right-0 top-12 w-80 md:w-96 card-secondary shadow-elevated z-50 overflow-hidden"
          >
            <div
              class="flex items-center justify-between p-4 border-b border-border"
            >
              <h3 class="text-sm font-semibold">Notifications</h3>
              <button
                class="text-xs text-accent hover:text-accent-hover"
                @click="store.markAllNotificationsRead"
              >
                Mark all read
              </button>
            </div>
            <div class="max-h-80 overflow-y-auto">
              <div
                v-for="n in store.notifications"
                :key="n.id"
                class="flex items-start gap-3 p-4 border-b border-border hover:bg-bg-hover transition-colors cursor-pointer"
                :class="{ 'opacity-60': n.read }"
                @click="store.markNotificationRead(n.id)"
              >
                <div
                  class="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                  :class="{
                    'bg-warning-muted text-warning': n.type === 'warning',
                    'bg-danger-muted text-danger': n.type === 'danger',
                    'bg-success-muted text-success': n.type === 'success',
                    'bg-blue-muted text-blue': n.type === 'info',
                  }"
                >
                  <AlertTriangle v-if="n.type === 'warning'" :size="14" />
                  <AlertCircle v-else-if="n.type === 'danger'" :size="14" />
                  <CheckCircle2 v-else-if="n.type === 'success'" :size="14" />
                  <Info v-else :size="14" />
                </div>
                <div class="flex-1 min-w-0">
                  <p class="text-sm font-medium text-text-primary">
                    {{ n.title }}
                  </p>
                  <p class="text-xs text-text-muted mt-0.5">{{ n.message }}</p>
                  <p class="text-[11px] text-text-muted mt-1">{{ n.time }}</p>
                </div>
                <div
                  v-if="!n.read"
                  class="w-2 h-2 rounded-full bg-accent flex-shrink-0 mt-2"
                />
              </div>
            </div>
            <div class="p-3 text-center border-t border-border">
              <router-link
                to="/notifications"
                class="text-xs text-accent hover:text-accent-hover font-medium"
                @click="showNotifications = false"
              >
                View all notifications
              </router-link>
            </div>
          </div>
        </Transition>
      </div>

      <!-- Theme Toggle -->
      <button
        class="btn-ghost btn-icon"
        @click="store.toggleTheme"
        aria-label="Toggle theme"
      >
        <Moon v-if="store.isDarkMode" :size="18" />
        <Sun v-else :size="18" />
      </button>
    </div>
  </header>
</template>

<script setup lang="ts">
  import { computed, ref, onMounted, onUnmounted } from 'vue'
  import { useRoute } from 'vue-router'
  import { useAppStore } from '@/stores/app'
  import {
    Menu,
    PanelLeftClose,
    PanelLeftOpen,
    Search,
    Bell,
    Moon,
    Sun,
    AlertTriangle,
    AlertCircle,
    CheckCircle2,
    Info,
  } from 'lucide-vue-next'

  const route = useRoute()
  const store = useAppStore()
  const showNotifications = ref(false)

  const currentPageTitle = computed(() => {
    return (route.meta?.title as string) || 'Dashboard'
  })

  // Close notifications on outside click
  function handleOutsideClick(e: MouseEvent) {
    if (showNotifications.value) {
      showNotifications.value = false
    }
  }

  // Keyboard shortcuts
  function handleKeydown(e: KeyboardEvent) {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault()
      store.toggleCommandPalette()
    }
  }

  onMounted(() => {
    document.addEventListener('keydown', handleKeydown)
  })

  onUnmounted(() => {
    document.removeEventListener('keydown', handleKeydown)
  })
</script>
