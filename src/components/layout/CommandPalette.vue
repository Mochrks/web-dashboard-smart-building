<template>
  <Teleport to="body">
    <div
      class="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh]"
      @click.self="store.toggleCommandPalette"
    >
      <div
        class="absolute inset-0 bg-black/60 backdrop-blur-sm"
        @click="store.toggleCommandPalette"
      />
      <div
        class="relative w-full max-w-lg mx-4 rounded-xl bg-bg-card border border-border shadow-elevated overflow-hidden animate-slide-up"
      >
        <!-- Search Input -->
        <div class="flex items-center gap-3 px-4 border-b border-border">
          <Search :size="18" class="text-text-muted flex-shrink-0" />
          <input
            ref="searchInput"
            v-model="query"
            type="text"
            placeholder="Search pages, properties, tenants..."
            class="flex-1 bg-transparent py-4 text-sm text-text-primary outline-none placeholder:text-text-muted"
          />
          <kbd
            class="text-[11px] bg-bg-hover text-text-muted px-1.5 py-0.5 rounded font-mono"
            >ESC</kbd
          >
        </div>

        <!-- Results -->
        <div class="max-h-80 overflow-y-auto py-2">
          <div v-if="filteredPages.length > 0">
            <p
              class="px-4 py-2 text-[11px] font-semibold uppercase tracking-widest text-text-muted"
            >
              Pages
            </p>
            <button
              v-for="page in filteredPages"
              :key="page.path"
              class="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-bg-hover transition-colors text-left"
              @click="navigateTo(page.path)"
            >
              <div
                class="w-8 h-8 rounded-lg bg-bg-card-secondary flex items-center justify-center"
              >
                <component
                  :is="getIcon(page.icon)"
                  :size="15"
                  class="text-text-muted"
                />
              </div>
              <div>
                <p class="text-sm font-medium text-text-primary">
                  {{ page.title }}
                </p>
                <p class="text-[11px] text-text-muted">{{ page.group }}</p>
              </div>
            </button>
          </div>

          <div
            v-if="filteredPages.length === 0 && query"
            class="py-8 text-center"
          >
            <p class="text-sm text-text-muted">No results for "{{ query }}"</p>
          </div>

          <!-- Quick Actions -->
          <div v-if="!query" class="border-t border-border mt-2 pt-2">
            <p
              class="px-4 py-2 text-[11px] font-semibold uppercase tracking-widest text-text-muted"
            >
              Quick Actions
            </p>
            <button
              v-for="action in quickActions"
              :key="action.label"
              class="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-bg-hover transition-colors text-left"
            >
              <div
                class="w-8 h-8 rounded-lg bg-accent-muted flex items-center justify-center"
              >
                <component
                  :is="action.iconComp"
                  :size="15"
                  class="text-accent"
                />
              </div>
              <p class="text-sm text-text-secondary">{{ action.label }}</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
  import { ref, computed, onMounted, onUnmounted, nextTick } from 'vue'
  import { useRouter } from 'vue-router'
  import { routes } from '@/router'
  import { useAppStore } from '@/stores/app'
  import {
    Search,
    Plus,
    FileText,
    Users,
    Wrench,
    LayoutDashboard,
    Building2,
    DoorOpen,
    Map,
    Receipt,
    CreditCard,
    TrendingDown,
    BarChart3,
    ClipboardList,
    Cpu,
    Shield,
    PieChart,
    CalendarCheck,
    MessageSquare,
    Bell,
    UserCog,
    Settings,
  } from 'lucide-vue-next'
  import type { Component } from 'vue'

  const store = useAppStore()
  const router = useRouter()
  const query = ref('')
  const searchInput = ref<HTMLInputElement | null>(null)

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

  interface PageResult {
    title: string
    path: string
    icon: string
    group: string
  }

  const allPages = computed<PageResult[]>(() => {
    return routes
      .filter((r) => r.meta?.title)
      .map((r) => ({
        title: r.meta!.title as string,
        path: r.path as string,
        icon: (r.meta!.icon as string) || 'LayoutDashboard',
        group: (r.meta!.group as string) || '',
      }))
  })

  const filteredPages = computed(() => {
    if (!query.value) return allPages.value
    const q = query.value.toLowerCase()
    return allPages.value.filter(
      (p) =>
        p.title.toLowerCase().includes(q) || p.group.toLowerCase().includes(q)
    )
  })

  const quickActions = [
    { label: 'Add New Property', iconComp: Plus },
    { label: 'Create Maintenance Request', iconComp: Wrench },
    { label: 'Generate Report', iconComp: FileText },
    { label: 'Add New Tenant', iconComp: Users },
  ]

  function navigateTo(path: string) {
    router.push(path)
    store.toggleCommandPalette()
  }

  function handleKeydown(e: KeyboardEvent) {
    if (e.key === 'Escape') {
      store.toggleCommandPalette()
    }
  }

  onMounted(() => {
    document.addEventListener('keydown', handleKeydown)
    nextTick(() => searchInput.value?.focus())
  })

  onUnmounted(() => {
    document.removeEventListener('keydown', handleKeydown)
  })
</script>
