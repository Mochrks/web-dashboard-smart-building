<template>
  <div class="space-y-6 animate-fade-in">
    <div
      class="flex flex-col md:flex-row md:items-center justify-between gap-4"
    >
      <div>
        <h1 class="text-2xl font-bold text-text-primary">
          Maintenance Requests
        </h1>
        <p class="text-sm text-text-muted mt-1">
          Track and manage maintenance tickets
        </p>
      </div>
      <button class="btn btn-primary btn-sm">
        <Plus :size="14" /> New Request
      </button>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard label="Open Tickets" value="23" color="warning"
        ><template #icon><AlertCircle :size="18" /></template
      ></StatCard>
      <StatCard label="In Progress" value="12" color="blue"
        ><template #icon><Clock :size="18" /></template
      ></StatCard>
      <StatCard label="Resolved Today" value="8" color="success"
        ><template #icon><CheckCircle :size="18" /></template
      ></StatCard>
      <StatCard
        label="Avg. Resolution"
        value="4.2 hrs"
        color="accent"
        trend="-12%"
        trendDirection="down"
        ><template #icon><Timer :size="18" /></template
      ></StatCard>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <DashCard title="Tickets by Priority" class="lg:col-span-2">
        <ChartWrapper
          type="bar"
          :height="260"
          :series="prioritySeries"
          :options="priorityOptions"
        />
      </DashCard>
      <DashCard title="Status Overview">
        <ChartWrapper
          type="radialBar"
          :height="260"
          :series="[72, 52, 35]"
          :options="statusRadial"
        />
      </DashCard>
    </div>

    <!-- Ticket Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      <div
        v-for="ticket in tickets"
        :key="ticket.id"
        class="card p-4 space-y-3"
      >
        <div class="flex items-start justify-between">
          <div class="flex items-center gap-2">
            <span class="text-xs text-text-muted font-mono">{{
              ticket.id
            }}</span>
            <span class="badge text-[11px]" :class="ticket.priorityClass">{{
              ticket.priority
            }}</span>
          </div>
          <span class="badge text-[11px]" :class="ticket.statusClass">{{
            ticket.status
          }}</span>
        </div>
        <h3 class="text-sm font-semibold text-text-primary">
          {{ ticket.title }}
        </h3>
        <p class="text-xs text-text-muted">{{ ticket.description }}</p>
        <div
          class="flex items-center gap-4 text-xs text-text-muted pt-2 border-t border-border"
        >
          <span class="flex items-center gap-1"
            ><MapPin :size="12" /> {{ ticket.location }}</span
          >
          <span class="flex items-center gap-1"
            ><Clock :size="12" /> {{ ticket.time }}</span
          >
        </div>
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-2">
            <div class="avatar w-6 h-6 text-[9px] bg-accent-muted text-accent">
              {{ ticket.assigneeInitials }}
            </div>
            <span class="text-xs text-text-secondary">{{
              ticket.assignee
            }}</span>
          </div>
          <button
            class="text-xs text-accent hover:text-accent-hover font-medium"
          >
            View →
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import StatCard from '@/components/shared/StatCard.vue'
  import DashCard from '@/components/shared/DashCard.vue'
  import ChartWrapper from '@/components/shared/ChartWrapper.vue'
  import {
    AlertCircle,
    Clock,
    CheckCircle,
    Timer,
    Plus,
    MapPin,
  } from 'lucide-vue-next'

  const prioritySeries = [
    { name: 'Open', data: [5, 8, 10] },
    { name: 'In Progress', data: [3, 5, 4] },
    { name: 'Resolved', data: [8, 12, 15] },
  ]
  const priorityOptions = {
    xaxis: { categories: ['High', 'Medium', 'Low'] },
    plotOptions: { bar: { borderRadius: 4, columnWidth: '55%' } },
    colors: ['#F59E0B', '#3B82F6', '#22C55E'],
  }
  const statusRadial = {
    labels: ['Resolved', 'In Progress', 'Open'],
    colors: ['#22C55E', '#3B82F6', '#F59E0B'],
    plotOptions: {
      radialBar: {
        hollow: { size: '35%' },
        dataLabels: {
          name: { fontSize: '12px', color: '#9CA3AF' },
          value: { fontSize: '16px', fontWeight: 700, color: '#F5F7FA' },
        },
      },
    },
  }

  const tickets = [
    {
      id: 'MR-1247',
      title: 'HVAC Unit #3 Malfunction',
      description:
        'Cooling system not functioning on floor 12. Temperature rising above 28°C.',
      priority: 'Urgent',
      priorityClass: 'badge-danger',
      status: 'Open',
      statusClass: 'badge-warning',
      location: 'Tower A - F12',
      time: '25 min ago',
      assignee: 'Mike Rodriguez',
      assigneeInitials: 'MR',
    },
    {
      id: 'MR-1246',
      title: 'Water Leak in Bathroom',
      description:
        'Tenant reports water leaking from ceiling in unit 3B bathroom.',
      priority: 'High',
      priorityClass: 'badge-danger',
      status: 'In Progress',
      statusClass: 'badge-blue',
      location: 'Harbor View - F3',
      time: '1 hr ago',
      assignee: 'Sarah Chen',
      assigneeInitials: 'SC',
    },
    {
      id: 'MR-1245',
      title: 'Elevator B Inspection Due',
      description:
        'Annual safety inspection due for elevator B in Tower B lobby.',
      priority: 'Medium',
      priorityClass: 'badge-warning',
      status: 'Scheduled',
      statusClass: 'badge-blue',
      location: 'Tower B - Lobby',
      time: '2 hrs ago',
      assignee: 'James Wilson',
      assigneeInitials: 'JW',
    },
    {
      id: 'MR-1244',
      title: 'Parking Sensor Offline',
      description: 'Level P2 sensors not responding. Manual count required.',
      priority: 'Low',
      priorityClass: 'badge-blue',
      status: 'Open',
      statusClass: 'badge-warning',
      location: 'Basement P2',
      time: '3 hrs ago',
      assignee: 'David Kim',
      assigneeInitials: 'DK',
    },
    {
      id: 'MR-1243',
      title: 'Light Fixture Replacement',
      description:
        'Multiple fluorescent lights flickering in 5th floor corridor.',
      priority: 'Low',
      priorityClass: 'badge-blue',
      status: 'In Progress',
      statusClass: 'badge-blue',
      location: 'Tower A - F5',
      time: '5 hrs ago',
      assignee: 'Tom Harris',
      assigneeInitials: 'TH',
    },
    {
      id: 'MR-1242',
      title: 'Door Lock Malfunction',
      description: 'Smart lock on unit 9A not responding to key card access.',
      priority: 'High',
      priorityClass: 'badge-danger',
      status: 'Resolved',
      statusClass: 'badge-success',
      location: 'Tower A - F9',
      time: '6 hrs ago',
      assignee: 'Mike Rodriguez',
      assigneeInitials: 'MR',
    },
  ]
</script>
