<template>
  <div class="space-y-6 animate-fade-in">
    <!-- Header -->
    <div
      class="flex flex-col md:flex-row md:items-center justify-between gap-4"
    >
      <div>
        <h1 class="text-2xl font-bold text-text-primary">
          Notifications Center
        </h1>
        <p class="text-sm text-text-muted mt-1">
          Real-time telemetry logs, network triggers, and physical security
          feeds
        </p>
      </div>
      <div class="flex items-center gap-2">
        <button class="btn btn-secondary btn-sm">
          <Check :size="14" /> Mark All Read
        </button>
        <button class="btn btn-primary btn-sm">
          <Settings :size="14" /> Alert Rules
        </button>
      </div>
    </div>

    <!-- Stats Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        label="Active Alerts"
        value="148"
        color="accent"
        subtitle="Total unresolved events"
      >
        <template #icon><Bell :size="18" /></template>
      </StatCard>
      <StatCard
        label="Critical Events"
        value="3"
        color="danger"
        subtitle="Requires immediate response"
      >
        <template #icon><AlertOctagon :size="18" /></template>
      </StatCard>
      <StatCard
        label="Warnings"
        value="12"
        color="warning"
        subtitle="IoT warning states"
      >
        <template #icon><AlertTriangle :size="18" /></template>
      </StatCard>
      <StatCard
        label="System Integrity"
        value="100%"
        color="success"
        subtitle="All nodes online"
      >
        <template #icon><Cpu :size="18" /></template>
      </StatCard>
    </div>

    <!-- Notifications List -->
    <DashCard
      title="Telemetry Stream & System Logs"
      subtitle="Filterable operational feeds"
      noPadding
    >
      <DataTable
        :columns="cols"
        :data="notifications"
        searchable
        searchPlaceholder="Search messages or sources..."
        :searchKeys="['message', 'source', 'category']"
        :pageSize="10"
      >
        <template #cell-severity="{ value }">
          <span
            class="badge text-[11px]"
            :class="{
              'badge-danger': value === 'Critical',
              'badge-warning': value === 'Warning',
              'badge-blue': value === 'Info',
            }"
            >{{ value }}</span
          >
        </template>
        <template #cell-category="{ value }">
          <span class="text-text-primary font-medium text-xs">{{ value }}</span>
        </template>
        <template #cell-message="{ value }">
          <span class="text-text-secondary font-medium">{{ value }}</span>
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
    Bell,
    AlertOctagon,
    AlertTriangle,
    Cpu,
    Check,
    Settings,
  } from 'lucide-vue-next'

  const cols = [
    { key: 'severity', label: 'Severity', width: '120px' },
    { key: 'category', label: 'Category', width: '140px' },
    { key: 'message', label: 'Description' },
    { key: 'source', label: 'Node Source', width: '160px' },
    { key: 'time', label: 'Timestamp', width: '140px' },
  ]

  const notifications = [
    {
      severity: 'Critical',
      category: 'IoT System',
      message: 'HVAC Compressor overload shutdown',
      source: 'Tower A - Floor 12',
      time: '18:20:41',
    },
    {
      severity: 'Warning',
      category: 'Water System',
      message: 'Water flow pressure dropped below 30 PSI',
      source: 'Tower B - Main Valve',
      time: '18:15:02',
    },
    {
      severity: 'Critical',
      category: 'Security',
      message: 'Unauthorized entry attempts detected',
      source: 'Loading Dock Door 2',
      time: '17:58:33',
    },
    {
      severity: 'Info',
      category: 'Billing',
      message: 'Stripe transaction payout succeeded ($24,500)',
      source: 'Finance Gateway',
      time: '17:30:00',
    },
    {
      severity: 'Info',
      category: 'Maintenance',
      message: 'Work Order #894 marked as completed by David Kim',
      source: 'Unit 4C',
      time: '16:45:12',
    },
    {
      severity: 'Warning',
      category: 'Security',
      message: 'CCTV Camera #12 signal attenuation',
      source: 'Basement P1 Sector C',
      time: '16:12:05',
    },
    {
      severity: 'Info',
      category: 'IoT System',
      message: 'Daily solar production cycle closed (312 kWh total)',
      source: 'Rooftop Panels',
      time: '16:00:00',
    },
    {
      severity: 'Info',
      category: 'Leasing',
      message: 'Lease contract digitally signed by Lisa Anderson',
      source: 'Portal System',
      time: '15:22:47',
    },
    {
      severity: 'Warning',
      category: 'IoT System',
      message: 'Elevator C high friction coefficient detected',
      source: 'Tower A Shaft B',
      time: '14:10:19',
    },
    {
      severity: 'Info',
      category: 'Billing',
      message: 'Rent invoice created for Unit 12B',
      source: 'Finance Gateway',
      time: '08:00:00',
    },
  ]
</script>
