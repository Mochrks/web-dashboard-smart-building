<template>
  <div class="card overflow-hidden">
    <div
      v-if="title || $slots.actions"
      class="flex items-center justify-between p-5 pb-0"
    >
      <div>
        <h3 class="text-sm font-semibold text-text-primary">{{ title }}</h3>
        <p v-if="subtitle" class="text-xs text-text-muted mt-0.5">
          {{ subtitle }}
        </p>
      </div>
      <slot name="actions" />
    </div>
    <div :class="noPadding ? '' : 'p-5'">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
  defineProps<{
    title?: string
    subtitle?: string
    noPadding?: boolean
  }>()
</script>
