<template>
  <div class="space-y-6 animate-fade-in">
    <!-- Header -->
    <div
      class="flex flex-col md:flex-row md:items-center justify-between gap-4"
    >
      <div>
        <h1 class="text-2xl font-bold text-text-primary">
          Occupancy Analytics
        </h1>
        <p class="text-sm text-text-muted mt-1">
          Real-time tenant distribution and structural optimization metrics
        </p>
      </div>
      <div class="flex items-center gap-2">
        <button class="btn btn-secondary btn-sm">
          <Download :size="14" /> Export Data
        </button>
        <button class="btn btn-primary btn-sm">
          <Plus :size="14" /> Add Tenant
        </button>
      </div>
    </div>

    <!-- Stats Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        label="Occupancy Rate"
        value="94.2%"
        trend="+1.8%"
        trendDirection="up"
        color="accent"
        subtitle="Across all properties"
      >
        <template #icon><Building2 :size="18" /></template>
      </StatCard>
      <StatCard
        label="Total Units"
        value="346"
        color="blue"
        subtitle="Residential & Commercial"
      >
        <template #icon><DoorOpen :size="18" /></template>
      </StatCard>
      <StatCard
        label="Occupied Units"
        value="326"
        color="success"
        subtitle="Active lease contracts"
      >
        <template #icon><Users :size="18" /></template>
      </StatCard>
      <StatCard
        label="Vacant Units"
        value="20"
        color="warning"
        subtitle="Ready to lease"
      >
        <template #icon><ArrowUpRight :size="18" /></template>
      </StatCard>
    </div>

    <!-- Charts -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <DashCard
        title="Occupancy History"
        subtitle="12-month occupancy trend"
        class="lg:col-span-2"
      >
        <ChartWrapper
          type="area"
          :height="280"
          :series="historySeries"
          :options="historyOptions"
        />
      </DashCard>
      <DashCard
        title="Distribution by Type"
        subtitle="Unit allocation and share"
      >
        <ChartWrapper
          type="donut"
          :height="260"
          :series="distSeries"
          :options="distOptions"
        />
        <div class="mt-4 space-y-2">
          <div
            v-for="(type, i) in distLabels"
            :key="i"
            class="flex items-center justify-between text-sm"
          >
            <div class="flex items-center gap-2">
              <div
                class="w-2.5 h-2.5 rounded-full"
                :style="{ backgroundColor: distColors[i] }"
              />
              <span class="text-text-secondary">{{ type }}</span>
            </div>
            <div class="text-right">
              <span class="text-text-primary font-medium mr-2"
                >{{ distValues[i] }} units</span
              >
              <span class="text-text-muted text-xs"
                >({{ ((distValues[i] / 346) * 100).toFixed(0) }}%)</span
              >
            </div>
          </div>
        </div>
      </DashCard>
    </div>

    <!-- Transitions table -->
    <DashCard
      title="Recent Move-Ins & Move-Outs"
      subtitle="Latest occupancy status updates"
      noPadding
    >
      <DataTable
        :columns="cols"
        :data="transitions"
        searchable
        searchPlaceholder="Search unit or tenant..."
        :searchKeys="['tenant', 'unit']"
        :pageSize="5"
      >
        <template #cell-tenant="{ row }">
          <div class="flex items-center gap-2">
            <div class="avatar w-7 h-7 text-[10px]" :class="row.avatarBg">
              {{ row.initials }}
            </div>
            <span class="text-text-primary font-medium">{{ row.tenant }}</span>
          </div>
        </template>
        <template #cell-type="{ value }">
          <span
            class="badge text-[11px]"
            :class="value === 'Move-In' ? 'badge-success' : 'badge-danger'"
            >{{ value }}</span
          >
        </template>
      </DataTable>
    </DashCard>
  </div>
</template>

<script setup lang="ts">
  import StatCard from '@/components/shared/StatCard.vue'
  import DashCard from '@/components/shared/DashCard.vue'
  import ChartWrapper from '@/components/shared/ChartWrapper.vue'
  import DataTable from '@/components/shared/DataTable.vue'
  import {
    Building2,
    DoorOpen,
    Users,
    ArrowUpRight,
    Download,
    Plus,
  } from 'lucide-vue-next'

  const historySeries = [
    {
      name: 'Occupancy %',
      data: [
        91.8, 92.0, 92.5, 92.1, 93.0, 93.4, 93.2, 93.8, 94.0, 93.9, 94.1, 94.2,
      ],
    },
  ]
  const historyOptions = {
    xaxis: {
      categories: [
        'Jun',
        'Jul',
        'Aug',
        'Sep',
        'Oct',
        'Nov',
        'Dec',
        'Jan',
        'Feb',
        'Mar',
        'Apr',
        'May',
      ],
    },
    yaxis: {
      min: 88,
      max: 100,
      labels: { formatter: (v: number) => v.toFixed(1) + '%' },
    },
    fill: { type: 'gradient', gradient: { opacityFrom: 0.4, opacityTo: 0.05 } },
  }

  const distSeries = [156, 97, 62, 31]
  const distLabels = ['Residential', 'Commercial', 'Retail', 'Storage']
  const distColors = ['#C6A969', '#3B82F6', '#22C55E', '#F59E0B']
  const distValues = [156, 97, 62, 31]
  const distOptions = {
    labels: distLabels,
    colors: distColors,
    plotOptions: {
      pie: {
        donut: {
          size: '72%',
          labels: {
            show: true,
            total: {
              show: true,
              label: 'Occupancy',
              fontSize: '13px',
              color: '#9CA3AF',
              formatter: () => '94.2%',
            },
            value: { fontSize: '20px', fontWeight: 700, color: '#F5F7FA' },
          },
        },
      },
    },
    legend: { show: false },
  }

  const cols = [
    { key: 'tenant', label: 'Tenant' },
    { key: 'unit', label: 'Unit' },
    { key: 'property', label: 'Property' },
    { key: 'type', label: 'Transition' },
    { key: 'date', label: 'Date' },
  ]

  const transitions = [
    {
      tenant: 'Sophia Martinez',
      initials: 'SM',
      avatarBg: 'bg-blue-muted text-blue',
      unit: 'Suite 104',
      property: 'Metro Business Park',
      type: 'Move-In',
      date: 'May 18, 2026',
    },
    {
      tenant: 'David Miller',
      initials: 'DM',
      avatarBg: 'bg-danger-muted text-danger',
      unit: 'Unit 14B',
      property: 'Skyline Residences',
      type: 'Move-Out',
      date: 'May 15, 2026',
    },
    {
      tenant: 'Vertex Solutions',
      initials: 'VS',
      avatarBg: 'bg-accent-muted text-accent',
      unit: 'Floor 18',
      property: 'Nexus Tower A',
      type: 'Move-In',
      date: 'May 12, 2026',
    },
    {
      tenant: 'Rachel Green',
      initials: 'RG',
      avatarBg: 'bg-success-muted text-success',
      unit: 'Unit 9C',
      property: 'Nexus Tower B',
      type: 'Move-In',
      date: 'May 10, 2026',
    },
    {
      tenant: 'Thomas Anderson',
      initials: 'TA',
      avatarBg: 'bg-warning-muted text-warning',
      unit: 'Unit 302',
      property: 'Skyline Residences',
      type: 'Move-Out',
      date: 'May 06, 2026',
    },
  ]
</script>
