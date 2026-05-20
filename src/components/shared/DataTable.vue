<template>
  <div class="table-container bg-bg-card">
    <!-- Table Header -->
    <div
      v-if="title || searchable || $slots.filters"
      class="flex flex-col md:flex-row md:items-center justify-between gap-3 p-4 border-b border-border"
    >
      <h3 v-if="title" class="text-sm font-semibold text-text-primary">
        {{ title }}
      </h3>
      <div class="flex items-center gap-2 flex-wrap">
        <slot name="filters" />
        <div v-if="searchable" class="relative">
          <Search
            :size="14"
            class="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
          />
          <input
            v-model="searchQuery"
            type="text"
            :placeholder="searchPlaceholder || 'Search...'"
            class="input pl-9 py-2 text-sm w-48 md:w-56"
          />
        </div>
      </div>
    </div>

    <!-- Table -->
    <div class="overflow-x-auto">
      <table class="data-table">
        <thead>
          <tr>
            <th
              v-for="col in columns"
              :key="col.key"
              :style="col.width ? { width: col.width } : {}"
            >
              {{ col.label }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(row, i) in paginatedData" :key="i">
            <td v-for="col in columns" :key="col.key">
              <slot :name="`cell-${col.key}`" :row="row" :value="row[col.key]">
                {{ row[col.key] }}
              </slot>
            </td>
          </tr>
          <tr v-if="paginatedData.length === 0">
            <td :colspan="columns.length" class="text-center py-12">
              <div class="empty-state">
                <p class="text-text-muted text-sm">No data available</p>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Pagination -->
    <div
      v-if="data.length > pageSize"
      class="flex items-center justify-between p-4 border-t border-border"
    >
      <p class="text-xs text-text-muted">
        Showing {{ (currentPage - 1) * pageSize + 1 }} to
        {{ Math.min(currentPage * pageSize, filteredData.length) }} of
        {{ filteredData.length }}
      </p>
      <div class="flex items-center gap-1">
        <button
          class="btn-ghost btn-sm btn-icon"
          :disabled="currentPage <= 1"
          @click="currentPage--"
        >
          <ChevronLeft :size="16" />
        </button>
        <button
          v-for="p in totalPages"
          :key="p"
          class="btn-sm min-w-[32px] rounded-md text-xs"
          :class="
            p === currentPage
              ? 'bg-accent text-bg-primary font-semibold'
              : 'btn-ghost'
          "
          @click="currentPage = p"
        >
          {{ p }}
        </button>
        <button
          class="btn-ghost btn-sm btn-icon"
          :disabled="currentPage >= totalPages"
          @click="currentPage++"
        >
          <ChevronRight :size="16" />
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref, computed } from 'vue'
  import { Search, ChevronLeft, ChevronRight } from 'lucide-vue-next'

  export interface TableColumn {
    key: string
    label: string
    width?: string
  }

  const props = defineProps<{
    title?: string
    columns: TableColumn[]
    data: Record<string, any>[]
    searchable?: boolean
    searchPlaceholder?: string
    searchKeys?: string[]
    pageSize?: number
  }>()

  const searchQuery = ref('')
  const currentPage = ref(1)
  const pageSize = computed(() => props.pageSize || 10)

  const filteredData = computed(() => {
    if (!searchQuery.value || !props.searchKeys) return props.data
    const q = searchQuery.value.toLowerCase()
    return props.data.filter((row) =>
      props.searchKeys!.some((key) =>
        String(row[key]).toLowerCase().includes(q)
      )
    )
  })

  const totalPages = computed(() =>
    Math.ceil(filteredData.value.length / pageSize.value)
  )

  const paginatedData = computed(() => {
    const start = (currentPage.value - 1) * pageSize.value
    return filteredData.value.slice(start, start + pageSize.value)
  })
</script>
