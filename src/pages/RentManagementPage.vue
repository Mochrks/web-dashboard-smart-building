<template>
  <div class="space-y-6 animate-fade-in">
    <div
      class="flex flex-col md:flex-row md:items-center justify-between gap-4"
    >
      <div>
        <h1 class="text-2xl font-bold text-text-primary">Rent Management</h1>
        <p class="text-sm text-text-muted mt-1">
          Monthly billing and payment tracking
        </p>
      </div>
      <div class="flex items-center gap-2">
        <select class="select text-sm">
          <option>May 2026</option>
          <option>April 2026</option>
          <option>March 2026</option>
        </select>
        <button class="btn btn-primary btn-sm">
          <FileText :size="14" /> Generate Invoices
        </button>
      </div>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard label="Total Billable" value="$284,530" color="accent"
        ><template #icon><DollarSign :size="18" /></template
      ></StatCard>
      <StatCard
        label="Collected"
        value="$256,200"
        color="success"
        subtitle="90.1%"
        ><template #icon><CheckCircle :size="18" /></template
      ></StatCard>
      <StatCard label="Pending" value="$18,430" color="warning"
        ><template #icon><Clock :size="18" /></template
      ></StatCard>
      <StatCard label="Overdue" value="$9,900" color="danger"
        ><template #icon><AlertTriangle :size="18" /></template
      ></StatCard>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <DashCard
        title="Collection Progress"
        subtitle="May 2026"
        class="lg:col-span-2"
      >
        <ChartWrapper
          type="bar"
          :height="280"
          :series="collectionSeries"
          :options="collectionOptions"
        />
      </DashCard>
      <DashCard title="Payment Status" subtitle="Current month">
        <ChartWrapper
          type="donut"
          :height="220"
          :series="[75, 15, 10]"
          :options="statusDonut"
        />
        <div class="mt-4 space-y-2">
          <div class="flex justify-between text-sm">
            <span class="flex items-center gap-2"
              ><span class="w-2.5 h-2.5 rounded-full bg-success" /> Paid</span
            ><span class="text-text-primary font-medium">218 units</span>
          </div>
          <div class="flex justify-between text-sm">
            <span class="flex items-center gap-2"
              ><span class="w-2.5 h-2.5 rounded-full bg-warning" />
              Pending</span
            ><span class="text-text-primary font-medium">42 units</span>
          </div>
          <div class="flex justify-between text-sm">
            <span class="flex items-center gap-2"
              ><span class="w-2.5 h-2.5 rounded-full bg-danger" /> Overdue</span
            ><span class="text-text-primary font-medium">28 units</span>
          </div>
        </div>
      </DashCard>
    </div>

    <!-- Rent Calendar Preview -->
    <DashCard title="Payment Calendar" subtitle="Upcoming due dates">
      <div class="grid grid-cols-7 gap-2">
        <div
          v-for="day in ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']"
          :key="day"
          class="text-center text-[11px] text-text-muted font-medium pb-2"
        >
          {{ day }}
        </div>
        <div
          v-for="d in calendarDays"
          :key="d.day"
          class="aspect-square rounded-lg border flex flex-col items-center justify-center p-1 text-xs transition-all"
          :class="{
            'border-border bg-bg-card-secondary': !d.hasDue,
            'border-accent/30 bg-accent/5 hover:border-accent cursor-pointer':
              d.hasDue,
            'border-danger/30 bg-danger/5': d.hasOverdue,
          }"
        >
          <span
            class="font-medium"
            :class="d.isToday ? 'text-accent' : 'text-text-secondary'"
            >{{ d.day }}</span
          >
          <span
            v-if="d.count"
            class="text-[10px] mt-0.5"
            :class="d.hasOverdue ? 'text-danger' : 'text-accent'"
            >{{ d.count }} due</span
          >
        </div>
      </div>
    </DashCard>

    <DashCard title="Invoice Details" noPadding>
      <DataTable
        :columns="invoiceColumns"
        :data="invoices"
        searchable
        searchPlaceholder="Search invoices..."
        :searchKeys="['tenant', 'unit']"
        :pageSize="6"
      >
        <template #cell-tenant="{ row }">
          <span class="text-text-primary font-medium">{{ row.tenant }}</span>
        </template>
        <template #cell-amount="{ value }">
          <span class="text-text-primary font-semibold">{{ value }}</span>
        </template>
        <template #cell-status="{ value }">
          <span
            class="badge text-[11px]"
            :class="{
              'badge-success': value === 'Paid',
              'badge-warning': value === 'Pending',
              'badge-danger': value === 'Overdue',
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
  import ChartWrapper from '@/components/shared/ChartWrapper.vue'
  import DataTable from '@/components/shared/DataTable.vue'
  import {
    DollarSign,
    CheckCircle,
    Clock,
    AlertTriangle,
    FileText,
  } from 'lucide-vue-next'

  const collectionSeries = [
    {
      name: 'Collected',
      data: [92, 88, 95, 90, 87, 93, 91, 89, 94, 90, 88, 90],
    },
    {
      name: 'Target',
      data: [100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100],
    },
  ]
  const collectionOptions = {
    xaxis: {
      categories: [
        'Jan',
        'Feb',
        'Mar',
        'Apr',
        'May',
        'Jun',
        'Jul',
        'Aug',
        'Sep',
        'Oct',
        'Nov',
        'Dec',
      ],
    },
    yaxis: { labels: { formatter: (val: number) => val + '%' } },
    plotOptions: { bar: { borderRadius: 4, columnWidth: '60%' } },
    colors: ['#C6A969', '#262B36'],
  }

  const statusDonut = {
    labels: ['Paid', 'Pending', 'Overdue'],
    colors: ['#22C55E', '#F59E0B', '#EF4444'],
    plotOptions: {
      pie: {
        donut: {
          size: '72%',
          labels: {
            show: true,
            total: {
              show: true,
              label: 'Collection',
              formatter: () => '90.1%',
            },
            value: { fontSize: '18px', fontWeight: 700, color: '#F5F7FA' },
          },
        },
      },
    },
    legend: { show: false },
  }

  const calendarDays = Array.from({ length: 35 }, (_, i) => {
    const day = i - 2
    if (day < 1 || day > 31)
      return {
        day: '',
        hasDue: false,
        hasOverdue: false,
        isToday: false,
        count: 0,
      }
    return {
      day,
      hasDue: [1, 5, 10, 15, 20, 25].includes(day),
      hasOverdue: [1, 5].includes(day),
      isToday: day === 20,
      count: [1, 15].includes(day)
        ? 45
        : [5, 10, 20, 25].includes(day)
          ? 12
          : 0,
    }
  })

  const invoiceColumns = [
    { key: 'invoice', label: 'Invoice #' },
    { key: 'tenant', label: 'Tenant' },
    { key: 'unit', label: 'Unit' },
    { key: 'amount', label: 'Amount' },
    { key: 'dueDate', label: 'Due Date' },
    { key: 'status', label: 'Status' },
  ]

  const invoices = [
    {
      invoice: 'INV-2026-0501',
      tenant: 'John Smith',
      unit: '12B',
      amount: '$3,500',
      dueDate: 'May 1, 2026',
      status: 'Paid',
    },
    {
      invoice: 'INV-2026-0502',
      tenant: 'Emily Davis',
      unit: '4A',
      amount: '$2,800',
      dueDate: 'May 1, 2026',
      status: 'Paid',
    },
    {
      invoice: 'INV-2026-0503',
      tenant: 'Apex Corp',
      unit: 'S-205',
      amount: '$8,200',
      dueDate: 'May 1, 2026',
      status: 'Pending',
    },
    {
      invoice: 'INV-2026-0504',
      tenant: 'Lisa Anderson',
      unit: '8C',
      amount: '$4,100',
      dueDate: 'May 1, 2026',
      status: 'Overdue',
    },
    {
      invoice: 'INV-2026-0505',
      tenant: 'Robert Wilson',
      unit: '11A',
      amount: '$5,200',
      dueDate: 'May 1, 2026',
      status: 'Paid',
    },
    {
      invoice: 'INV-2026-0506',
      tenant: 'Anna Martinez',
      unit: '6D',
      amount: '$2,900',
      dueDate: 'May 1, 2026',
      status: 'Paid',
    },
    {
      invoice: 'INV-2026-0507',
      tenant: 'TechFlow Inc',
      unit: 'S-110',
      amount: '$6,500',
      dueDate: 'May 5, 2026',
      status: 'Pending',
    },
    {
      invoice: 'INV-2026-0508',
      tenant: 'Kevin Brown',
      unit: '7E',
      amount: '$3,800',
      dueDate: 'May 5, 2026',
      status: 'Overdue',
    },
  ]
</script>
