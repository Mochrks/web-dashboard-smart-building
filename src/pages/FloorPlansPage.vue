<template>
  <div class="space-y-6 animate-fade-in">
    <div
      class="flex flex-col md:flex-row md:items-center justify-between gap-4"
    >
      <div>
        <h1 class="text-2xl font-bold text-text-primary">Floor Plans</h1>
        <p class="text-sm text-text-muted mt-1">
          Interactive building floor navigation
        </p>
      </div>
      <div class="flex items-center gap-2">
        <select v-model="selectedBuilding" class="select text-sm">
          <option v-for="b in buildings" :key="b" :value="b">{{ b }}</option>
        </select>
        <select v-model="selectedFloor" class="select text-sm">
          <option v-for="f in floors" :key="f" :value="f">Floor {{ f }}</option>
        </select>
      </div>
    </div>

    <!-- Floor Stats -->
    <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
      <div class="card p-4 text-center">
        <p class="text-[11px] text-text-muted uppercase tracking-wide">
          Total Rooms
        </p>
        <p class="text-xl font-bold text-text-primary mt-1">
          {{ floorRooms.length }}
        </p>
      </div>
      <div class="card p-4 text-center">
        <p class="text-[11px] text-text-muted uppercase tracking-wide">
          Occupied
        </p>
        <p class="text-xl font-bold text-success mt-1">
          {{ floorRooms.filter((r) => r.status === 'occupied').length }}
        </p>
      </div>
      <div class="card p-4 text-center">
        <p class="text-[11px] text-text-muted uppercase tracking-wide">
          Vacant
        </p>
        <p class="text-xl font-bold text-warning mt-1">
          {{ floorRooms.filter((r) => r.status === 'vacant').length }}
        </p>
      </div>
      <div class="card p-4 text-center">
        <p class="text-[11px] text-text-muted uppercase tracking-wide">
          Maintenance
        </p>
        <p class="text-xl font-bold text-danger mt-1">
          {{ floorRooms.filter((r) => r.status === 'maintenance').length }}
        </p>
      </div>
    </div>

    <!-- Floor Map -->
    <DashCard
      title="Floor Layout"
      :subtitle="`${selectedBuilding} — Floor ${selectedFloor}`"
    >
      <template #actions>
        <div class="flex items-center gap-4 text-xs">
          <div class="flex items-center gap-1.5">
            <div class="w-3 h-3 rounded bg-success/30 border border-success" />
            Occupied
          </div>
          <div class="flex items-center gap-1.5">
            <div class="w-3 h-3 rounded bg-warning/30 border border-warning" />
            Vacant
          </div>
          <div class="flex items-center gap-1.5">
            <div class="w-3 h-3 rounded bg-danger/30 border border-danger" />
            Maintenance
          </div>
        </div>
      </template>

      <div
        class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3"
      >
        <div
          v-for="room in floorRooms"
          :key="room.id"
          class="relative p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 hover:scale-[1.02] group"
          :class="{
            'bg-success/5 border-success/30 hover:border-success':
              room.status === 'occupied',
            'bg-warning/5 border-warning/30 hover:border-warning':
              room.status === 'vacant',
            'bg-danger/5 border-danger/30 hover:border-danger':
              room.status === 'maintenance',
          }"
          @mouseenter="hoveredRoom = room.id"
          @mouseleave="hoveredRoom = null"
        >
          <div class="flex items-start justify-between mb-2">
            <p class="text-sm font-semibold text-text-primary">
              {{ room.name }}
            </p>
            <div
              class="w-2 h-2 rounded-full"
              :class="{
                'bg-success animate-pulse-soft': room.status === 'occupied',
                'bg-warning': room.status === 'vacant',
                'bg-danger animate-pulse-soft': room.status === 'maintenance',
              }"
            />
          </div>
          <p class="text-[11px] text-text-muted">{{ room.type }}</p>
          <p class="text-xs text-text-secondary mt-1">{{ room.area }}</p>
          <p v-if="room.tenant" class="text-[11px] text-accent mt-1.5 truncate">
            {{ room.tenant }}
          </p>

          <!-- Hover Tooltip -->
          <div
            v-if="hoveredRoom === room.id && room.status === 'maintenance'"
            class="absolute -top-10 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-danger/20 border border-danger/30 rounded-lg text-[11px] text-danger whitespace-nowrap z-10"
          >
            <Wrench :size="10" class="inline mr-1" /> {{ room.maintenanceNote }}
          </div>
        </div>
      </div>
    </DashCard>

    <!-- Floor Navigation -->
    <DashCard title="Quick Navigation" subtitle="Jump to any floor">
      <div class="flex flex-wrap gap-2">
        <button
          v-for="f in 20"
          :key="f"
          class="w-12 h-12 rounded-lg border transition-all text-sm font-medium"
          :class="
            f === selectedFloor
              ? 'bg-accent text-bg-primary border-accent'
              : 'bg-bg-card-secondary border-border text-text-secondary hover:border-accent hover:text-accent'
          "
          @click="selectedFloor = f"
        >
          {{ f }}
        </button>
      </div>
    </DashCard>
  </div>
</template>

<script setup lang="ts">
  import { ref, computed } from 'vue'
  import DashCard from '@/components/shared/DashCard.vue'
  import { Wrench } from 'lucide-vue-next'

  const selectedBuilding = ref('Nexus Tower A')
  const selectedFloor = ref(12)
  const hoveredRoom = ref<string | null>(null)
  const buildings = [
    'Nexus Tower A',
    'Nexus Tower B',
    'Skyline Residences',
    'Metro Business Park',
  ]
  const floors = Array.from({ length: 20 }, (_, i) => i + 1)

  const floorRooms = computed(() => [
    {
      id: '12A',
      name: '12A',
      type: '2BR Apartment',
      area: '1,200 sqft',
      status: 'occupied',
      tenant: 'James Wilson',
    },
    {
      id: '12B',
      name: '12B',
      type: '2BR Apartment',
      area: '1,150 sqft',
      status: 'occupied',
      tenant: 'John Smith',
    },
    {
      id: '12C',
      name: '12C',
      type: 'Studio',
      area: '650 sqft',
      status: 'vacant',
      tenant: null,
    },
    {
      id: '12D',
      name: '12D',
      type: '1BR Apartment',
      area: '850 sqft',
      status: 'occupied',
      tenant: 'Sarah Chen',
    },
    {
      id: '12E',
      name: '12E',
      type: '1BR Apartment',
      area: '820 sqft',
      status: 'maintenance',
      tenant: null,
      maintenanceNote: 'Plumbing repair in progress',
    },
    {
      id: '12F',
      name: '12F',
      type: '3BR Penthouse',
      area: '2,400 sqft',
      status: 'occupied',
      tenant: 'David Kim',
    },
    {
      id: '12G',
      name: '12G',
      type: 'Studio',
      area: '600 sqft',
      status: 'occupied',
      tenant: 'Emily Park',
    },
    {
      id: '12H',
      name: '12H',
      type: '2BR Apartment',
      area: '1,100 sqft',
      status: 'vacant',
      tenant: null,
    },
    {
      id: '12I',
      name: '12I',
      type: '1BR Apartment',
      area: '880 sqft',
      status: 'occupied',
      tenant: 'Michael Brown',
    },
    {
      id: '12J',
      name: '12J',
      type: 'Studio',
      area: '580 sqft',
      status: 'occupied',
      tenant: 'Lisa Anderson',
    },
  ])
</script>
