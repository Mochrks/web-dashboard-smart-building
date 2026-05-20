<template>
  <div class="space-y-6 animate-fade-in">
    <div
      class="flex flex-col md:flex-row md:items-center justify-between gap-4"
    >
      <div>
        <h1 class="text-2xl font-bold text-text-primary">Work Orders</h1>
        <p class="text-sm text-text-muted mt-1">
          Manage maintenance workflow and task tracking
        </p>
      </div>
      <div class="flex items-center gap-2">
        <div class="tab-list">
          <button
            v-for="t in tabs"
            :key="t"
            class="tab-item"
            :class="{ active: activeTab === t }"
            @click="activeTab = t"
          >
            {{ t }}
          </button>
        </div>
        <button class="btn btn-primary btn-sm">
          <Plus :size="14" /> Create Order
        </button>
      </div>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard label="Total Orders" value="156" color="blue"
        ><template #icon><ClipboardList :size="18" /></template
      ></StatCard>
      <StatCard label="Pending Approval" value="8" color="warning"
        ><template #icon><Clock :size="18" /></template
      ></StatCard>
      <StatCard label="In Progress" value="24" color="accent"
        ><template #icon><Wrench :size="18" /></template
      ></StatCard>
      <StatCard label="Completed" value="124" color="success"
        ><template #icon><CheckCircle :size="18" /></template
      ></StatCard>
    </div>

    <!-- Workflow Pipeline -->
    <DashCard title="Order Pipeline" subtitle="Workflow stages">
      <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div
          v-for="stage in pipeline"
          :key="stage.label"
          class="p-4 rounded-xl border border-border text-center hover:border-accent/30 transition-colors"
        >
          <div
            class="w-10 h-10 rounded-xl mx-auto flex items-center justify-center mb-2"
            :class="stage.iconBg"
          >
            <component :is="stage.icon" :size="18" />
          </div>
          <p class="text-lg font-bold text-text-primary">{{ stage.count }}</p>
          <p class="text-xs text-text-muted mt-0.5">{{ stage.label }}</p>
        </div>
      </div>
    </DashCard>

    <DashCard title="Work Orders" noPadding>
      <DataTable
        :columns="cols"
        :data="orders"
        searchable
        searchPlaceholder="Search orders..."
        :searchKeys="['title', 'assignee', 'property']"
        :pageSize="8"
      >
        <template #cell-title="{ row }">
          <div>
            <p class="text-text-primary font-medium">{{ row.title }}</p>
            <p class="text-[11px] text-text-muted">{{ row.orderId }}</p>
          </div>
        </template>
        <template #cell-priority="{ value }">
          <span
            class="badge text-[11px]"
            :class="{
              'badge-danger': value === 'High',
              'badge-warning': value === 'Medium',
              'badge-blue': value === 'Low',
            }"
            >{{ value }}</span
          >
        </template>
        <template #cell-status="{ value }">
          <span
            class="badge text-[11px]"
            :class="{
              'badge-success': value === 'Completed',
              'badge-blue': value === 'In Progress',
              'badge-warning': value === 'Pending',
              'badge-accent': value === 'Approved',
            }"
            >{{ value }}</span
          >
        </template>
        <template #cell-assignee="{ row }">
          <div class="flex items-center gap-2">
            <div class="avatar w-6 h-6 text-[9px] bg-accent-muted text-accent">
              {{ row.assigneeInit }}
            </div>
            <span>{{ row.assignee }}</span>
          </div>
        </template>
      </DataTable>
    </DashCard>
  </div>
</template>

<script setup lang="ts">
  import { ref } from 'vue'
  import StatCard from '@/components/shared/StatCard.vue'
  import DashCard from '@/components/shared/DashCard.vue'
  import DataTable from '@/components/shared/DataTable.vue'
  import {
    ClipboardList,
    Clock,
    Wrench,
    CheckCircle,
    Plus,
    FileCheck,
    Play,
    Pause,
  } from 'lucide-vue-next'

  const tabs = ['All', 'Pending', 'In Progress', 'Completed']
  const activeTab = ref('All')

  const pipeline = [
    {
      label: 'Submitted',
      count: 8,
      icon: ClipboardList,
      iconBg: 'bg-warning-muted text-warning',
    },
    {
      label: 'Approved',
      count: 6,
      icon: FileCheck,
      iconBg: 'bg-accent-muted text-accent',
    },
    {
      label: 'In Progress',
      count: 24,
      icon: Play,
      iconBg: 'bg-blue-muted text-blue',
    },
    {
      label: 'Completed',
      count: 124,
      icon: CheckCircle,
      iconBg: 'bg-success-muted text-success',
    },
  ]

  const cols = [
    { key: 'title', label: 'Work Order' },
    { key: 'property', label: 'Property' },
    { key: 'priority', label: 'Priority' },
    { key: 'assignee', label: 'Assignee' },
    { key: 'created', label: 'Created' },
    { key: 'status', label: 'Status' },
  ]
  const orders = [
    {
      orderId: 'WO-892',
      title: 'HVAC System Repair',
      property: 'Nexus Tower A',
      priority: 'High',
      assignee: 'Mike Rodriguez',
      assigneeInit: 'MR',
      created: 'May 18',
      status: 'In Progress',
    },
    {
      orderId: 'WO-891',
      title: 'Parking Lot Repaint',
      property: 'Metro Business',
      priority: 'Low',
      assignee: 'Tom Harris',
      assigneeInit: 'TH',
      created: 'May 17',
      status: 'Approved',
    },
    {
      orderId: 'WO-890',
      title: 'Elevator Safety Inspection',
      property: 'Tower B',
      priority: 'High',
      assignee: 'James Wilson',
      assigneeInit: 'JW',
      created: 'May 16',
      status: 'Pending',
    },
    {
      orderId: 'WO-889',
      title: 'Lobby Renovation',
      property: 'Skyline Residences',
      priority: 'Medium',
      assignee: 'Sarah Chen',
      assigneeInit: 'SC',
      created: 'May 15',
      status: 'In Progress',
    },
    {
      orderId: 'WO-888',
      title: 'Fire Alarm Testing',
      property: 'All Properties',
      priority: 'High',
      assignee: 'David Kim',
      assigneeInit: 'DK',
      created: 'May 14',
      status: 'Completed',
    },
    {
      orderId: 'WO-887',
      title: 'Plumbing Overhaul',
      property: 'Harbor View',
      priority: 'Medium',
      assignee: 'Mike Rodriguez',
      assigneeInit: 'MR',
      created: 'May 13',
      status: 'Completed',
    },
    {
      orderId: 'WO-886',
      title: 'Security Camera Install',
      property: 'Nexus Tower A',
      priority: 'Medium',
      assignee: 'David Kim',
      assigneeInit: 'DK',
      created: 'May 12',
      status: 'Completed',
    },
    {
      orderId: 'WO-885',
      title: 'Window Cleaning',
      property: 'The Pinnacle',
      priority: 'Low',
      assignee: 'Tom Harris',
      assigneeInit: 'TH',
      created: 'May 11',
      status: 'Completed',
    },
  ]
</script>
