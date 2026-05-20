<template>
  <div class="space-y-6 animate-fade-in">
    <div
      class="flex flex-col md:flex-row md:items-center justify-between gap-4"
    >
      <div>
        <h1 class="text-2xl font-bold text-text-primary">Units</h1>
        <p class="text-sm text-text-muted mt-1">
          Track all units across properties
        </p>
      </div>
      <div class="flex items-center gap-2">
        <button class="btn btn-secondary btn-sm">
          <Filter :size="14" /> Filters
        </button>
        <button class="btn btn-primary btn-sm">
          <Plus :size="14" /> Add Unit
        </button>
      </div>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard label="Total Units" value="346" color="blue"
        ><template #icon><DoorOpen :size="18" /></template
      ></StatCard>
      <StatCard label="Occupied" value="326" color="success" subtitle="94.2%"
        ><template #icon><CheckCircle :size="18" /></template
      ></StatCard>
      <StatCard label="Vacant" value="14" color="warning"
        ><template #icon><AlertCircle :size="18" /></template
      ></StatCard>
      <StatCard label="Under Maintenance" value="6" color="danger"
        ><template #icon><Wrench :size="18" /></template
      ></StatCard>
    </div>

    <DashCard noPadding>
      <DataTable
        title="All Units"
        :columns="columns"
        :data="units"
        searchable
        searchPlaceholder="Search units..."
        :searchKeys="['unit', 'property', 'tenant']"
        :pageSize="8"
      >
        <template #cell-unit="{ row }">
          <div>
            <p class="text-text-primary font-medium">{{ row.unit }}</p>
            <p class="text-[11px] text-text-muted">{{ row.type }}</p>
          </div>
        </template>
        <template #cell-property="{ value }">
          <span class="text-text-primary">{{ value }}</span>
        </template>
        <template #cell-tenant="{ value }">
          <span
            :class="value === '—' ? 'text-text-muted' : 'text-text-primary'"
            >{{ value }}</span
          >
        </template>
        <template #cell-rent="{ value }">
          <span class="text-text-primary font-medium">{{ value }}</span>
        </template>
        <template #cell-status="{ value }">
          <span
            class="badge text-[11px]"
            :class="{
              'badge-success': value === 'Occupied',
              'badge-warning': value === 'Vacant',
              'badge-danger': value === 'Maintenance',
              'badge-blue': value === 'Reserved',
            }"
            >{{ value }}</span
          >
        </template>
        <template #cell-floor="{ value }">
          <span class="text-text-secondary">Floor {{ value }}</span>
        </template>
        <template #filters>
          <select class="select text-sm">
            <option>All Properties</option>
            <option>Nexus Tower A</option>
            <option>Skyline Residences</option>
          </select>
          <select class="select text-sm">
            <option>All Status</option>
            <option>Occupied</option>
            <option>Vacant</option>
            <option>Maintenance</option>
          </select>
        </template>
      </DataTable>
    </DashCard>
  </div>
</template>

<script setup lang="ts">
  import StatCard from '@/components/shared/StatCard.vue'
  import DashCard from '@/components/shared/DashCard.vue'
  import DataTable from '@/components/shared/DataTable.vue'
  import {
    DoorOpen,
    CheckCircle,
    AlertCircle,
    Wrench,
    Plus,
    Filter,
  } from 'lucide-vue-next'

  const columns = [
    { key: 'unit', label: 'Unit' },
    { key: 'property', label: 'Property' },
    { key: 'floor', label: 'Floor' },
    { key: 'tenant', label: 'Tenant' },
    { key: 'rent', label: 'Rent/mo' },
    { key: 'status', label: 'Status' },
  ]

  const units = [
    {
      unit: 'Unit 12B',
      type: '2BR Apartment',
      property: 'Nexus Tower A',
      floor: 12,
      tenant: 'John Smith',
      rent: '$3,500',
      status: 'Occupied',
    },
    {
      unit: 'Unit 4A',
      type: 'Studio',
      property: 'Skyline Residences',
      floor: 4,
      tenant: 'Emily Davis',
      rent: '$2,800',
      status: 'Occupied',
    },
    {
      unit: 'Suite S-205',
      type: 'Office Suite',
      property: 'Metro Business Park',
      floor: 2,
      tenant: 'Apex Corp',
      rent: '$8,200',
      status: 'Occupied',
    },
    {
      unit: 'Unit 8C',
      type: '1BR Apartment',
      property: 'Nexus Tower B',
      floor: 8,
      tenant: '—',
      rent: '$4,100',
      status: 'Vacant',
    },
    {
      unit: 'Unit 11A',
      type: '3BR Penthouse',
      property: 'Skyline Residences',
      floor: 11,
      tenant: 'Robert Wilson',
      rent: '$5,200',
      status: 'Occupied',
    },
    {
      unit: 'Unit 6D',
      type: '1BR Apartment',
      property: 'Nexus Tower A',
      floor: 6,
      tenant: 'Anna Martinez',
      rent: '$2,900',
      status: 'Occupied',
    },
    {
      unit: 'Suite S-110',
      type: 'Office Suite',
      property: 'Metro Business Park',
      floor: 1,
      tenant: 'TechFlow Inc',
      rent: '$6,500',
      status: 'Occupied',
    },
    {
      unit: 'Unit 3B',
      type: 'Studio',
      property: 'Harbor View',
      floor: 3,
      tenant: '—',
      rent: '$2,200',
      status: 'Maintenance',
    },
    {
      unit: 'Unit 15F',
      type: '2BR Apartment',
      property: 'The Pinnacle',
      floor: 15,
      tenant: 'Lisa Chen',
      rent: '$4,800',
      status: 'Occupied',
    },
    {
      unit: 'Unit 9A',
      type: '1BR Apartment',
      property: 'Nexus Tower A',
      floor: 9,
      tenant: '—',
      rent: '$3,100',
      status: 'Reserved',
    },
    {
      unit: 'Unit 7E',
      type: '2BR Apartment',
      property: 'Nexus Tower B',
      floor: 7,
      tenant: 'Kevin Park',
      rent: '$3,800',
      status: 'Occupied',
    },
    {
      unit: 'Unit 2C',
      type: 'Studio',
      property: 'Skyline Residences',
      floor: 2,
      tenant: 'Maria Santos',
      rent: '$2,400',
      status: 'Occupied',
    },
  ]
</script>
