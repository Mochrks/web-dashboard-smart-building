<template>
  <div class="flex h-screen overflow-hidden bg-bg-primary">
    <!-- Mobile Sidebar Overlay -->
    <Transition name="fade">
      <div
        v-if="store.mobileSidebarOpen"
        class="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
        @click="store.closeMobileSidebar"
      />
    </Transition>
    <Transition name="sidebar">
      <aside
        v-if="store.mobileSidebarOpen"
        class="fixed inset-y-0 left-0 z-50 h-full w-72 overflow-y-auto bg-bg-card border-r border-border lg:hidden"
      >
        <AppSidebar @navigate="store.closeMobileSidebar" />
      </aside>
    </Transition>

    <!-- Desktop Sidebar -->
    <aside
      class="hidden lg:flex flex-col border-r border-border bg-bg-card transition-all duration-300 ease-in-out flex-shrink-0 overflow-hidden"
      :class="store.sidebarCollapsed ? 'w-[72px]' : 'w-[260px]'"
    >
      <AppSidebar />
    </aside>

    <!-- Main Content -->
    <div class="flex flex-1 flex-col overflow-hidden">
      <TopNav />
      <main class="flex-1 overflow-y-auto p-4 md:p-6" id="main-content">
        <router-view v-slot="{ Component }">
          <Transition name="page" mode="out-in">
            <component :is="Component" />
          </Transition>
        </router-view>
      </main>
    </div>

    <!-- Command Palette -->
    <CommandPalette v-if="store.commandPaletteOpen" />

    <!-- Mobile FAB -->
    <button
      class="fab lg:hidden"
      @click="store.toggleCommandPalette"
      aria-label="Quick actions"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <line x1="12" y1="5" x2="12" y2="19" />
        <line x1="5" y1="12" x2="19" y2="12" />
      </svg>
    </button>
  </div>
</template>

<script setup lang="ts">
  import { watch } from 'vue'
  import { useAppStore } from '@/stores/app'
  import AppSidebar from '@/components/layout/AppSidebar.vue'
  import TopNav from '@/components/layout/TopNav.vue'
  import CommandPalette from '@/components/layout/CommandPalette.vue'

  const store = useAppStore()

  // Watch theme changes and apply 'dark' class to html element
  watch(
    () => store.isDarkMode,
    (isDark) => {
      if (isDark) {
        document.documentElement.classList.add('dark')
      } else {
        document.documentElement.classList.remove('dark')
      }
    },
    { immediate: true }
  )
</script>
