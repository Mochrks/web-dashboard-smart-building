<template>
  <div class="space-y-6 animate-fade-in">
    <!-- Header -->
    <div
      class="flex flex-col md:flex-row md:items-center justify-between gap-4"
    >
      <div>
        <h1 class="text-2xl font-bold text-text-primary">Lease Management</h1>
        <p class="text-sm text-text-muted mt-1">
          Track contract lifecycle, deposits, and automatic renewal streams
        </p>
      </div>
      <div class="flex items-center gap-2">
        <button class="btn btn-secondary btn-sm">
          <Download :size="14" /> Export Report
        </button>
        <button class="btn btn-primary btn-sm">
          <Plus :size="14" /> Create Lease
        </button>
      </div>
    </div>

    <!-- Stats Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        label="Active Leases"
        value="284"
        color="accent"
        subtitle="Total active agreements"
      >
        <template #icon><FileText :size="18" /></template>
      </StatCard>
      <StatCard
        label="Expiring (30 Days)"
        value="12"
        color="warning"
        subtitle="Urgent action required"
      >
        <template #icon><Clock :size="18" /></template>
      </StatCard>
      <StatCard
        label="Pending Review"
        value="5"
        color="blue"
        subtitle="Awaiting tenant signature"
      >
        <template #icon><AlertTriangle :size="18" /></template>
      </StatCard>
      <StatCard
        label="Average Rent"
        value="$4,280"
        color="success"
        subtitle="Monthly rate average"
      >
        <template #icon><DollarSign :size="18" /></template>
      </StatCard>
    </div>

    <!-- Leases list -->
    <DashCard
      title="All Lease Agreements"
      subtitle="Full active and pending contract records"
      noPadding
    >
      <DataTable
        :columns="cols"
        :data="leases"
        searchable
        searchPlaceholder="Search tenant or property..."
        :searchKeys="['tenant', 'property', 'unit']"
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
        <template #cell-rent="{ value }">
          <span class="text-text-primary font-semibold">{{ value }}</span>
        </template>
        <template #cell-status="{ value }">
          <span
            class="badge text-[11px]"
            :class="{
              'badge-success': value === 'Active',
              'badge-warning': value === 'Expiring',
              'badge-blue': value === 'Pending',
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
    FileText,
    Clock,
    AlertTriangle,
    DollarSign,
    Download,
    Plus,
  } from 'lucide-vue-next'

  const cols = [
    { key: 'tenant', label: 'Tenant' },
    { key: 'property', label: 'Property' },
    { key: 'unit', label: 'Unit' },
    { key: 'startDate', label: 'Start Date' },
    { key: 'endDate', label: 'End Date' },
    { key: 'rent', label: 'Rent' },
    { key: 'status', label: 'Status' },
  ]

  const leases = [
    {
      tenant: 'John Smith',
      initials: 'JS',
      avatarBg: 'bg-blue-muted text-blue',
      property: 'Nexus Tower A',
      unit: '12B',
      startDate: 'Jan 01, 2025',
      endDate: 'Dec 31, 2026',
      rent: '$3,500',
      status: 'Active',
    },
    {
      tenant: 'Emily Davis',
      initials: 'ED',
      avatarBg: 'bg-success-muted text-success',
      property: 'Skyline Residences',
      unit: '4A',
      startDate: 'May 15, 2025',
      endDate: 'May 14, 2026',
      rent: '$2,800',
      status: 'Expiring',
    },
    {
      tenant: 'Michael Chen',
      initials: 'MC',
      avatarBg: 'bg-accent-muted text-accent',
      property: 'Metro Business Park',
      unit: 'S-205',
      startDate: 'Nov 01, 2024',
      endDate: 'Oct 31, 2025',
      rent: '$8,200',
      status: 'Active',
    },
    {
      tenant: 'Lisa Anderson',
      initials: 'LA',
      avatarBg: 'bg-warning-muted text-warning',
      property: 'Nexus Tower B',
      unit: '8C',
      startDate: 'Jun 01, 2025',
      endDate: 'May 31, 2026',
      rent: '$4,100',
      status: 'Pending',
    },
    {
      tenant: 'Robert Wilson',
      initials: 'RW',
      avatarBg: 'bg-danger-muted text-danger',
      property: 'Skyline Residences',
      unit: '11A',
      startDate: 'Mar 10, 2025',
      endDate: 'Mar 09, 2026',
      rent: '$3,200',
      status: 'Active',
    },
    {
      tenant: 'Anna Martinez',
      initials: 'AM',
      avatarBg: 'bg-blue-muted text-blue',
      property: 'Nexus Tower A',
      unit: '6D',
      startDate: 'Feb 15, 2025',
      endDate: 'Feb 14, 2026',
      rent: '$2,900',
      status: 'Active',
    },
    {
      tenant: 'TechFlow Inc',
      initials: 'TF',
      avatarBg: 'bg-success-muted text-success',
      property: 'Metro Business Park',
      unit: 'S-110',
      startDate: 'Aug 01, 2025',
      endDate: 'Jul 31, 2026',
      rent: '$6,500',
      status: 'Pending',
    },
    {
      tenant: 'David Miller',
      initials: 'DM',
      avatarBg: 'bg-danger-muted text-danger',
      property: 'Skyline Residences',
      unit: '14B',
      startDate: 'Sep 01, 2024',
      endDate: 'Aug 31, 2025',
      rent: '$3,800',
      status: 'Active',
    },
    {
      tenant: 'Sarah Park',
      initials: 'SP',
      avatarBg: 'bg-warning-muted text-warning',
      property: 'Nexus Tower A',
      unit: '10C',
      startDate: 'Apr 01, 2025',
      endDate: 'Mar 31, 2026',
      rent: '$4,800',
      status: 'Active',
    },
  ]
</script>
