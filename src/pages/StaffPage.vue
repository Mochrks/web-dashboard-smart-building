<template>
  <div class="space-y-6 animate-fade-in">
    <!-- Header -->
    <div
      class="flex flex-col md:flex-row md:items-center justify-between gap-4"
    >
      <div>
        <h1 class="text-2xl font-bold text-text-primary">Staff & Vendors</h1>
        <p class="text-sm text-text-muted mt-1">
          Operational directories of building managers, technicians, and
          specialized third-party contractors
        </p>
      </div>
      <div class="flex items-center gap-2">
        <button class="btn btn-secondary btn-sm">
          <Download :size="14" /> Export Contacts
        </button>
        <button class="btn btn-primary btn-sm">
          <Plus :size="14" /> Add Personnel
        </button>
      </div>
    </div>

    <!-- Stats Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        label="On-Duty Personnel"
        value="8"
        color="success"
        subtitle="Currently active in field"
      >
        <template #icon><UserCheck :size="18" /></template>
      </StatCard>
      <StatCard
        label="External Vendors"
        value="14"
        color="blue"
        subtitle="Contracted specialist firms"
      >
        <template #icon><Briefcase :size="18" /></template>
      </StatCard>
      <StatCard
        label="Avg Response Time"
        value="18m"
        color="accent"
        subtitle="Urgent support requests"
      >
        <template #icon><Zap :size="18" /></template>
      </StatCard>
      <StatCard
        label="Active Work Orders"
        value="12"
        color="warning"
        subtitle="Currently assigned tasks"
      >
        <template #icon><Wrench :size="18" /></template>
      </StatCard>
    </div>

    <!-- Directory list -->
    <DashCard
      title="Personnel Directory"
      subtitle="Managers, technicians, and vendor list"
      noPadding
    >
      <DataTable
        :columns="cols"
        :data="staff"
        searchable
        searchPlaceholder="Search by name, role, or company..."
        :searchKeys="['name', 'role', 'type']"
        :pageSize="8"
      >
        <template #cell-name="{ row }">
          <div class="flex items-center gap-2">
            <div class="avatar w-7 h-7 text-[10px]" :class="row.avatarBg">
              {{ row.initials }}
            </div>
            <span class="text-text-primary font-medium">{{ row.name }}</span>
          </div>
        </template>
        <template #cell-type="{ value }">
          <span
            class="badge text-[11px]"
            :class="value === 'Internal' ? 'badge-blue' : 'badge-accent'"
            >{{ value }}</span
          >
        </template>
        <template #cell-status="{ value }">
          <span
            class="badge text-[11px]"
            :class="{
              'badge-success': value === 'On-Duty',
              'badge-warning': value === 'On-Call',
              'badge-danger': value === 'Off-Duty',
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
    UserCheck,
    Briefcase,
    Zap,
    Wrench,
    Download,
    Plus,
  } from 'lucide-vue-next'

  const cols = [
    { key: 'name', label: 'Name' },
    { key: 'role', label: 'Specialty / Role' },
    { key: 'type', label: 'Type' },
    { key: 'email', label: 'Email Address' },
    { key: 'phone', label: 'Phone Number' },
    { key: 'rating', label: 'Performance' },
    { key: 'status', label: 'Status' },
  ]

  const staff = [
    {
      name: 'Sarah Chen',
      initials: 'SC',
      avatarBg: 'bg-blue-muted text-blue',
      role: 'Senior Property Manager',
      type: 'Internal',
      email: 's.chen@nexusproperty.com',
      phone: '+1 (555) 019-2834',
      rating: '4.9/5',
      status: 'On-Duty',
    },
    {
      name: 'David Kim',
      initials: 'DK',
      avatarBg: 'bg-success-muted text-success',
      role: 'Lead HVAC Engineer',
      type: 'Internal',
      email: 'd.kim@nexusproperty.com',
      phone: '+1 (555) 019-3948',
      rating: '4.8/5',
      status: 'On-Duty',
    },
    {
      name: 'Apex Elevators',
      initials: 'AE',
      avatarBg: 'bg-accent-muted text-accent',
      role: 'Elevator Maintenance Firm',
      type: 'Contractor',
      email: 'dispatch@apexelevators.com',
      phone: '+1 (555) 021-9988',
      rating: '4.7/5',
      status: 'On-Call',
    },
    {
      name: 'James Park',
      initials: 'JP',
      avatarBg: 'bg-warning-muted text-warning',
      role: 'Security Supervisor',
      type: 'Internal',
      email: 'j.park@nexusproperty.com',
      phone: '+1 (555) 019-8812',
      rating: '4.9/5',
      status: 'On-Duty',
    },
    {
      name: 'VoltMaster Electrical',
      initials: 'VE',
      avatarBg: 'bg-danger-muted text-danger',
      role: 'High Voltage Specialist',
      type: 'Contractor',
      email: 'support@voltmaster.com',
      phone: '+1 (555) 023-4122',
      rating: '4.6/5',
      status: 'On-Call',
    },
    {
      name: 'Maria Lopez',
      initials: 'ML',
      avatarBg: 'bg-blue-muted text-blue',
      role: 'Leasing Consultant',
      type: 'Internal',
      email: 'm.lopez@nexusproperty.com',
      phone: '+1 (555) 019-5561',
      rating: '4.8/5',
      status: 'Off-Duty',
    },
    {
      name: 'EcoShine Cleaning',
      initials: 'EC',
      avatarBg: 'bg-success-muted text-success',
      role: 'Janitorial & Facilities',
      type: 'Contractor',
      email: 'info@ecoshine.com',
      phone: '+1 (555) 024-5599',
      rating: '4.5/5',
      status: 'On-Duty',
    },
  ]
</script>
