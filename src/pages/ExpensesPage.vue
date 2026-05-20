<template>
  <div class="space-y-6 animate-fade-in">
    <div
      class="flex flex-col md:flex-row md:items-center justify-between gap-4"
    >
      <div>
        <h1 class="text-2xl font-bold text-text-primary">Expenses</h1>
        <p class="text-sm text-text-muted mt-1">
          Track operational and maintenance costs
        </p>
      </div>
      <div class="flex items-center gap-2">
        <select class="select text-sm">
          <option>May 2026</option>
          <option>April 2026</option>
        </select>
        <button class="btn btn-primary btn-sm">
          <Plus :size="14" /> Add Expense
        </button>
      </div>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        label="Total Expenses"
        value="$125,400"
        color="danger"
        trend="+5.2%"
        trendDirection="up"
        ><template #icon><TrendingDown :size="18" /></template
      ></StatCard>
      <StatCard label="Operational" value="$68,200" color="blue"
        ><template #icon><Settings :size="18" /></template
      ></StatCard>
      <StatCard label="Maintenance" value="$32,800" color="warning"
        ><template #icon><Wrench :size="18" /></template
      ></StatCard>
      <StatCard label="Utilities" value="$24,400" color="accent"
        ><template #icon><Zap :size="18" /></template
      ></StatCard>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <DashCard title="Expense Breakdown" subtitle="By category">
        <ChartWrapper
          type="donut"
          :height="260"
          :series="[54, 26, 20]"
          :options="categoryDonut"
        />
        <div class="mt-4 grid grid-cols-3 gap-3">
          <div class="text-center p-3 rounded-lg bg-bg-card-secondary">
            <p class="text-[11px] text-text-muted">Operational</p>
            <p class="text-sm font-bold text-blue mt-0.5">$68.2K</p>
          </div>
          <div class="text-center p-3 rounded-lg bg-bg-card-secondary">
            <p class="text-[11px] text-text-muted">Maintenance</p>
            <p class="text-sm font-bold text-warning mt-0.5">$32.8K</p>
          </div>
          <div class="text-center p-3 rounded-lg bg-bg-card-secondary">
            <p class="text-[11px] text-text-muted">Utilities</p>
            <p class="text-sm font-bold text-accent mt-0.5">$24.4K</p>
          </div>
        </div>
      </DashCard>
      <DashCard title="Monthly Trend" subtitle="Last 12 months">
        <ChartWrapper
          type="line"
          :height="300"
          :series="trendSeries"
          :options="trendOptions"
        />
      </DashCard>
    </div>

    <DashCard title="Expense Records" noPadding>
      <DataTable
        :columns="cols"
        :data="expenses"
        searchable
        searchPlaceholder="Search expenses..."
        :searchKeys="['description', 'vendor', 'category']"
        :pageSize="8"
      >
        <template #cell-description="{ row }">
          <div>
            <p class="text-text-primary font-medium">{{ row.description }}</p>
            <p class="text-[11px] text-text-muted">{{ row.property }}</p>
          </div>
        </template>
        <template #cell-amount="{ value }"
          ><span class="text-text-primary font-semibold">{{
            value
          }}</span></template
        >
        <template #cell-category="{ value }">
          <span
            class="badge text-[11px]"
            :class="{
              'badge-blue': value === 'Operational',
              'badge-warning': value === 'Maintenance',
              'badge-accent': value === 'Utilities',
            }"
            >{{ value }}</span
          >
        </template>
        <template #cell-status="{ value }">
          <span
            class="badge text-[11px]"
            :class="{
              'badge-success': value === 'Paid',
              'badge-warning': value === 'Pending',
              'badge-blue': value === 'Approved',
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
  import { TrendingDown, Settings, Wrench, Zap, Plus } from 'lucide-vue-next'

  const categoryDonut = {
    labels: ['Operational', 'Maintenance', 'Utilities'],
    colors: ['#3B82F6', '#F59E0B', '#C6A969'],
    plotOptions: {
      pie: {
        donut: {
          size: '72%',
          labels: {
            show: true,
            total: { show: true, label: 'Total', formatter: () => '$125.4K' },
            value: { fontSize: '18px', fontWeight: 700, color: '#F5F7FA' },
          },
        },
      },
    },
    legend: { show: false },
  }
  const trendSeries = [
    {
      name: 'Operational',
      data: [62, 58, 65, 60, 63, 68, 66, 64, 70, 65, 67, 68],
    },
    {
      name: 'Maintenance',
      data: [28, 32, 25, 30, 35, 28, 31, 34, 29, 33, 30, 33],
    },
    {
      name: 'Utilities',
      data: [20, 22, 21, 23, 24, 22, 25, 23, 24, 25, 24, 24],
    },
  ]
  const trendOptions = {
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
    yaxis: { labels: { formatter: (v: number) => '$' + v + 'k' } },
    colors: ['#3B82F6', '#F59E0B', '#C6A969'],
  }

  const cols = [
    { key: 'expId', label: 'ID' },
    { key: 'description', label: 'Description' },
    { key: 'vendor', label: 'Vendor' },
    { key: 'amount', label: 'Amount' },
    { key: 'category', label: 'Category' },
    { key: 'date', label: 'Date' },
    { key: 'status', label: 'Status' },
  ]
  const expenses = [
    {
      expId: 'EXP-301',
      description: 'HVAC System Repair',
      property: 'Nexus Tower A',
      vendor: 'CoolTech HVAC',
      amount: '$4,200',
      category: 'Maintenance',
      date: 'May 18',
      status: 'Paid',
    },
    {
      expId: 'EXP-300',
      description: 'Security Patrol Services',
      property: 'All Properties',
      vendor: 'SecureForce LLC',
      amount: '$12,500',
      category: 'Operational',
      date: 'May 15',
      status: 'Paid',
    },
    {
      expId: 'EXP-299',
      description: 'Electricity Bill',
      property: 'Nexus Tower A',
      vendor: 'ConEd',
      amount: '$8,400',
      category: 'Utilities',
      date: 'May 12',
      status: 'Pending',
    },
    {
      expId: 'EXP-298',
      description: 'Elevator Maintenance',
      property: 'Skyline Residences',
      vendor: 'Otis Elevators',
      amount: '$3,200',
      category: 'Maintenance',
      date: 'May 10',
      status: 'Approved',
    },
    {
      expId: 'EXP-297',
      description: 'Landscaping Services',
      property: 'Metro Business Park',
      vendor: 'GreenScape Co.',
      amount: '$2,800',
      category: 'Operational',
      date: 'May 8',
      status: 'Paid',
    },
    {
      expId: 'EXP-296',
      description: 'Water Supply',
      property: 'All Properties',
      vendor: 'NYC Water',
      amount: '$6,200',
      category: 'Utilities',
      date: 'May 5',
      status: 'Paid',
    },
    {
      expId: 'EXP-295',
      description: 'Plumbing Repairs',
      property: 'Nexus Tower B',
      vendor: 'QuickFix Plumbing',
      amount: '$1,800',
      category: 'Maintenance',
      date: 'May 3',
      status: 'Paid',
    },
    {
      expId: 'EXP-294',
      description: 'Cleaning Services',
      property: 'All Properties',
      vendor: 'SparkClean Inc.',
      amount: '$9,500',
      category: 'Operational',
      date: 'May 1',
      status: 'Paid',
    },
  ]
</script>
