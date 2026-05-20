<template>
  <div class="card p-5" :class="{ 'card-interactive': clickable }">
    <div class="flex items-start justify-between mb-3">
      <div
        class="w-10 h-10 rounded-xl flex items-center justify-center"
        :class="iconBgClass"
      >
        <slot name="icon" />
      </div>
      <div
        v-if="trend"
        class="flex items-center gap-1 text-xs font-medium"
        :class="trendClass"
      >
        <TrendingUp v-if="trendDirection === 'up'" :size="14" />
        <TrendingDown v-else :size="14" />
        {{ trend }}
      </div>
    </div>
    <p class="text-text-muted text-xs font-medium mb-1">{{ label }}</p>
    <p class="kpi-value text-text-primary">{{ value }}</p>
    <p v-if="subtitle" class="text-text-muted text-xs mt-1">{{ subtitle }}</p>
  </div>
</template>

<script setup lang="ts">
  import { computed } from 'vue'
  import { TrendingUp, TrendingDown } from 'lucide-vue-next'

  const props = defineProps<{
    label: string
    value: string | number
    subtitle?: string
    trend?: string
    trendDirection?: 'up' | 'down'
    color?: 'accent' | 'blue' | 'success' | 'warning' | 'danger'
    clickable?: boolean
  }>()

  const iconBgClass = computed(() => {
    const map: Record<string, string> = {
      accent: 'bg-accent-muted text-accent',
      blue: 'bg-blue-muted text-blue',
      success: 'bg-success-muted text-success',
      warning: 'bg-warning-muted text-warning',
      danger: 'bg-danger-muted text-danger',
    }
    return map[props.color || 'accent'] || map.accent
  })

  const trendClass = computed(() => {
    return props.trendDirection === 'up' ? 'text-success' : 'text-danger'
  })
</script>
