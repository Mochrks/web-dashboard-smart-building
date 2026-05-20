<template>
  <div class="space-y-6 animate-fade-in">
    <div
      class="flex flex-col md:flex-row md:items-center justify-between gap-4"
    >
      <div>
        <h1 class="text-2xl font-bold text-text-primary">Properties</h1>
        <p class="text-sm text-text-muted mt-1">
          Manage and monitor all your properties
        </p>
      </div>
      <div class="flex items-center gap-2">
        <div class="tab-list">
          <button
            v-for="v in ['Grid', 'List']"
            :key="v"
            class="tab-item"
            :class="{ active: view === v }"
            @click="view = v"
          >
            {{ v }}
          </button>
        </div>
        <button class="btn btn-primary btn-sm">
          <Plus :size="14" /> Add Property
        </button>
      </div>
    </div>

    <!-- Filters -->
    <div class="flex flex-wrap items-center gap-3">
      <div class="relative flex-1 min-w-[200px] max-w-sm">
        <Search
          :size="14"
          class="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
        />
        <input
          v-model="search"
          class="input pl-9 text-sm"
          placeholder="Search properties..."
        />
      </div>
      <select class="select text-sm">
        <option>All Types</option>
        <option>Residential</option>
        <option>Commercial</option>
        <option>Mixed-Use</option>
      </select>
      <select class="select text-sm">
        <option>All Status</option>
        <option>Active</option>
        <option>Under Maintenance</option>
      </select>
    </div>

    <!-- KPI Cards -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        label="Total Properties"
        value="12"
        color="accent"
        trend="+2"
        trendDirection="up"
        ><template #icon><Building2 :size="18" /></template
      ></StatCard>
      <StatCard
        label="Total Units"
        value="346"
        color="blue"
        trend="+15"
        trendDirection="up"
        ><template #icon><DoorOpen :size="18" /></template
      ></StatCard>
      <StatCard label="Avg. Occupancy" value="94.2%" color="success"
        ><template #icon><PieChart :size="18" /></template
      ></StatCard>
      <StatCard
        label="Portfolio Value"
        value="$42.5M"
        color="accent"
        trend="+8.3%"
        trendDirection="up"
        ><template #icon><TrendingUp :size="18" /></template
      ></StatCard>
    </div>

    <!-- Property Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      <div
        v-for="prop in properties"
        :key="prop.id"
        class="card-interactive overflow-hidden group"
      >
        <!-- Property Image -->
        <div class="h-44 bg-bg-card-secondary relative overflow-hidden">
          <div
            class="absolute inset-0 bg-gradient-to-b from-transparent to-bg-card/80 z-10"
          />
          <div class="absolute inset-0 flex items-center justify-center">
            <Building2 :size="48" class="text-text-muted/20" />
          </div>
          <div class="absolute top-3 right-3 z-20">
            <span class="badge text-[11px]" :class="prop.statusClass">{{
              prop.status
            }}</span>
          </div>
          <div class="absolute bottom-3 left-3 z-20">
            <p class="text-xs text-text-muted">{{ prop.type }}</p>
          </div>
        </div>
        <!-- Property Info -->
        <div class="p-4">
          <h3
            class="text-base font-semibold text-text-primary group-hover:text-accent transition-colors"
          >
            {{ prop.name }}
          </h3>
          <p class="text-xs text-text-muted mt-1 flex items-center gap-1">
            <MapPin :size="12" /> {{ prop.address }}
          </p>
          <div class="grid grid-cols-3 gap-3 mt-4">
            <div>
              <p class="text-[11px] text-text-muted">Units</p>
              <p class="text-sm font-semibold text-text-primary">
                {{ prop.units }}
              </p>
            </div>
            <div>
              <p class="text-[11px] text-text-muted">Occupancy</p>
              <p
                class="text-sm font-semibold"
                :class="prop.occupancy >= 90 ? 'text-success' : 'text-warning'"
              >
                {{ prop.occupancy }}%
              </p>
            </div>
            <div>
              <p class="text-[11px] text-text-muted">Revenue</p>
              <p class="text-sm font-semibold text-text-primary">
                {{ prop.revenue }}
              </p>
            </div>
          </div>
          <div class="mt-3">
            <div class="progress-bar">
              <div
                class="progress-bar-fill bg-accent"
                :style="{ width: prop.occupancy + '%' }"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref } from 'vue'
  import StatCard from '@/components/shared/StatCard.vue'
  import {
    Building2,
    DoorOpen,
    PieChart,
    TrendingUp,
    Plus,
    Search,
    MapPin,
  } from 'lucide-vue-next'

  const view = ref('Grid')
  const search = ref('')

  const properties = [
    {
      id: 1,
      name: 'Nexus Tower A',
      address: '123 Financial District, NYC',
      type: 'Commercial',
      units: 85,
      occupancy: 96,
      revenue: '$128K',
      status: 'Active',
      statusClass: 'badge-success',
    },
    {
      id: 2,
      name: 'Skyline Residences',
      address: '456 Park Avenue, NYC',
      type: 'Residential',
      units: 120,
      occupancy: 94,
      revenue: '$89K',
      status: 'Active',
      statusClass: 'badge-success',
    },
    {
      id: 3,
      name: 'Metro Business Park',
      address: '789 Commerce Blvd, NYC',
      type: 'Commercial',
      units: 42,
      occupancy: 88,
      revenue: '$62K',
      status: 'Active',
      statusClass: 'badge-success',
    },
    {
      id: 4,
      name: 'Nexus Tower B',
      address: '125 Financial District, NYC',
      type: 'Mixed-Use',
      units: 64,
      occupancy: 97,
      revenue: '$95K',
      status: 'Active',
      statusClass: 'badge-success',
    },
    {
      id: 5,
      name: 'Harbor View Apartments',
      address: '312 Waterfront Dr, NYC',
      type: 'Residential',
      units: 35,
      occupancy: 91,
      revenue: '$42K',
      status: 'Maintenance',
      statusClass: 'badge-warning',
    },
    {
      id: 6,
      name: 'The Pinnacle',
      address: '800 Summit Ave, NYC',
      type: 'Residential',
      units: 48,
      occupancy: 100,
      revenue: '$76K',
      status: 'Active',
      statusClass: 'badge-success',
    },
  ]
</script>
