<template>
  <div class="space-y-6 animate-fade-in">
    <!-- Header -->
    <div
      class="flex flex-col md:flex-row md:items-center justify-between gap-4"
    >
      <div>
        <h1 class="text-2xl font-bold text-text-primary">
          Bookings & Reservations
        </h1>
        <p class="text-sm text-text-muted mt-1">
          Manage shared spaces, resources, and automatic billing schedules
        </p>
      </div>
      <div class="flex items-center gap-2">
        <button class="btn btn-secondary btn-sm">
          <Download :size="14" /> Download Schedule
        </button>
        <button class="btn btn-primary btn-sm">
          <Plus :size="14" /> New Booking
        </button>
      </div>
    </div>

    <!-- Stats Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        label="Total Bookings"
        value="142"
        color="accent"
        subtitle="This month reservations"
      >
        <template #icon><CalendarCheck :size="18" /></template>
      </StatCard>
      <StatCard
        label="Active Today"
        value="8"
        color="success"
        subtitle="In-progress usage"
      >
        <template #icon><Clock :size="18" /></template>
      </StatCard>
      <StatCard
        label="Amenity Revenue"
        value="$4,200"
        color="blue"
        trend="+15%"
        trendDirection="up"
        subtitle="Paid reservations"
      >
        <template #icon><DollarSign :size="18" /></template>
      </StatCard>
      <StatCard
        label="Peak Amenity"
        value="Rooftop"
        color="warning"
        subtitle="Most popular spot"
      >
        <template #icon><Sparkles :size="18" /></template>
      </StatCard>
    </div>

    <!-- Bookings list -->
    <DashCard
      title="Recent Reservations"
      subtitle="Tenant amenity bookings log"
      noPadding
    >
      <DataTable
        :columns="cols"
        :data="bookings"
        searchable
        searchPlaceholder="Search tenant or amenity..."
        :searchKeys="['tenant', 'amenity', 'property']"
        :pageSize="8"
      >
        <template #cell-tenant="{ row }">
          <div class="flex items-center gap-2">
            <div class="avatar w-7 h-7 text-[10px]" :class="row.avatarBg">
              {{ row.initials }}
            </div>
            <span class="text-text-primary font-medium">{{ row.tenant }}</span>
          </div>
        </template>
        <template #cell-cost="{ value }">
          <span class="text-text-primary font-semibold">{{ value }}</span>
        </template>
        <template #cell-status="{ value }">
          <span
            class="badge text-[11px]"
            :class="{
              'badge-success': value === 'Confirmed',
              'badge-warning': value === 'Pending',
              'badge-danger': value === 'Cancelled',
            }"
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
  import DataTable from '@/components/shared/DataTable.vue'
  import {
    CalendarCheck,
    Clock,
    DollarSign,
    Sparkles,
    Download,
    Plus,
  } from 'lucide-vue-next'

  const cols = [
    { key: 'tenant', label: 'Tenant' },
    { key: 'amenity', label: 'Amenity' },
    { key: 'property', label: 'Property' },
    { key: 'date', label: 'Date' },
    { key: 'time', label: 'Time' },
    { key: 'cost', label: 'Cost' },
    { key: 'status', label: 'Status' },
  ]

  const bookings = [
    {
      tenant: 'Sarah Chen',
      initials: 'SC',
      avatarBg: 'bg-blue-muted text-blue',
      amenity: 'Conference Room A',
      property: 'Nexus Tower A',
      date: 'May 20, 2026',
      time: '14:00 - 16:00',
      cost: '$50',
      status: 'Confirmed',
    },
    {
      tenant: 'Vertex Solutions',
      initials: 'VS',
      avatarBg: 'bg-accent-muted text-accent',
      amenity: 'Executive Boardroom',
      property: 'Metro Business Park',
      date: 'May 20, 2026',
      time: '09:00 - 11:30',
      cost: '$120',
      status: 'Confirmed',
    },
    {
      tenant: 'James Park',
      initials: 'JP',
      avatarBg: 'bg-success-muted text-success',
      amenity: 'Rooftop Lounge',
      property: 'Skyline Residences',
      date: 'May 21, 2026',
      time: '18:00 - 22:00',
      cost: '$250',
      status: 'Pending',
    },
    {
      tenant: 'Lisa Anderson',
      initials: 'LA',
      avatarBg: 'bg-warning-muted text-warning',
      amenity: 'Sky Gym Private',
      property: 'Nexus Tower B',
      date: 'May 21, 2026',
      time: '07:00 - 08:30',
      cost: '$30',
      status: 'Confirmed',
    },
    {
      tenant: 'Robert Wilson',
      initials: 'RW',
      avatarBg: 'bg-danger-muted text-danger',
      amenity: 'Conference Room B',
      property: 'Skyline Residences',
      date: 'May 22, 2026',
      time: '13:00 - 15:00',
      cost: '$40',
      status: 'Confirmed',
    },
    {
      tenant: 'Maria Lopez',
      initials: 'ML',
      avatarBg: 'bg-blue-muted text-blue',
      amenity: 'Rooftop Lounge',
      property: 'Skyline Residences',
      date: 'May 23, 2026',
      time: '19:00 - 23:00',
      cost: '$250',
      status: 'Cancelled',
    },
    {
      tenant: 'TechFlow Inc',
      initials: 'TF',
      avatarBg: 'bg-success-muted text-success',
      amenity: 'Conference Room C',
      property: 'Metro Business Park',
      date: 'May 24, 2026',
      time: '10:00 - 12:00',
      cost: '$50',
      status: 'Pending',
    },
  ]
</script>
