<template>
  <div class="space-y-6 animate-fade-in">
    <div
      class="flex flex-col md:flex-row md:items-center justify-between gap-4"
    >
      <div>
        <h1 class="text-2xl font-bold text-text-primary">Payments</h1>
        <p class="text-sm text-text-muted mt-1">
          Track all transactions and revenue
        </p>
      </div>
      <div class="flex items-center gap-2">
        <button class="btn btn-secondary btn-sm">
          <Download :size="14" /> Export
        </button>
        <button class="btn btn-primary btn-sm">
          <Plus :size="14" /> Record Payment
        </button>
      </div>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        label="Total Revenue"
        value="$284,530"
        color="accent"
        trend="+12.5%"
        trendDirection="up"
        subtitle="This month"
        ><template #icon><DollarSign :size="18" /></template
      ></StatCard>
      <StatCard
        label="Transactions"
        value="342"
        color="blue"
        trend="+8%"
        trendDirection="up"
        ><template #icon><ArrowUpDown :size="18" /></template
      ></StatCard>
      <StatCard label="Avg. Payment" value="$3,850" color="success"
        ><template #icon><CreditCard :size="18" /></template
      ></StatCard>
      <StatCard label="Failed Payments" value="4" color="danger"
        ><template #icon><XCircle :size="18" /></template
      ></StatCard>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <DashCard title="Revenue Trend" subtitle="Monthly incoming payments">
        <ChartWrapper
          type="area"
          :height="260"
          :series="revSeries"
          :options="revOptions"
        />
      </DashCard>
      <DashCard title="Payment Methods" subtitle="Distribution by gateway">
        <ChartWrapper
          type="bar"
          :height="260"
          :series="methodSeries"
          :options="methodOptions"
        />
      </DashCard>
    </div>

    <DashCard title="All Transactions" noPadding>
      <DataTable
        :columns="cols"
        :data="transactions"
        searchable
        searchPlaceholder="Search transactions..."
        :searchKeys="['tenant', 'method']"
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
        <template #cell-amount="{ value }"
          ><span class="text-text-primary font-semibold">{{
            value
          }}</span></template
        >
        <template #cell-status="{ value }">
          <span
            class="badge text-[11px]"
            :class="{
              'badge-success': value === 'Completed',
              'badge-warning': value === 'Pending',
              'badge-danger': value === 'Failed',
            }"
            >{{ value }}</span
          >
        </template>
        <template #cell-method="{ value }">
          <div class="flex items-center gap-2">
            <CreditCard :size="13" class="text-text-muted" /><span>{{
              value
            }}</span>
          </div>
        </template>
        <template #filters>
          <select class="select text-sm">
            <option>All Status</option>
            <option>Completed</option>
            <option>Pending</option>
            <option>Failed</option>
          </select>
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
    ArrowUpDown,
    CreditCard,
    XCircle,
    Plus,
    Download,
  } from 'lucide-vue-next'

  const revSeries = [
    {
      name: 'Revenue',
      data: [
        185000, 192000, 210000, 198000, 225000, 240000, 235000, 252000, 260000,
        271000, 278000, 284530,
      ],
    },
  ]
  const revOptions = {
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
    yaxis: {
      labels: { formatter: (v: number) => '$' + (v / 1000).toFixed(0) + 'k' },
    },
    fill: { type: 'gradient', gradient: { opacityFrom: 0.4, opacityTo: 0.05 } },
  }

  const methodSeries = [{ name: 'Amount', data: [145000, 82000, 38000, 19530] }]
  const methodOptions = {
    xaxis: {
      categories: ['Bank Transfer', 'Credit Card', 'Auto-Debit', 'Cash/Check'],
    },
    yaxis: {
      labels: { formatter: (v: number) => '$' + (v / 1000).toFixed(0) + 'k' },
    },
    plotOptions: {
      bar: { borderRadius: 6, columnWidth: '55%', distributed: true },
    },
    colors: ['#C6A969', '#3B82F6', '#22C55E', '#F59E0B'],
    legend: { show: false },
  }

  const cols = [
    { key: 'txId', label: 'Transaction ID' },
    { key: 'tenant', label: 'Tenant' },
    { key: 'amount', label: 'Amount' },
    { key: 'method', label: 'Method' },
    { key: 'date', label: 'Date' },
    { key: 'status', label: 'Status' },
  ]

  const transactions = [
    {
      txId: 'TXN-4821',
      tenant: 'John Smith',
      initials: 'JS',
      avatarBg: 'bg-blue-muted text-blue',
      amount: '$3,500',
      method: 'Bank Transfer',
      date: 'May 18, 2026',
      status: 'Completed',
    },
    {
      txId: 'TXN-4820',
      tenant: 'Emily Davis',
      initials: 'ED',
      avatarBg: 'bg-success-muted text-success',
      amount: '$2,800',
      method: 'Credit Card',
      date: 'May 17, 2026',
      status: 'Completed',
    },
    {
      txId: 'TXN-4819',
      tenant: 'Apex Corp',
      initials: 'AC',
      avatarBg: 'bg-accent-muted text-accent',
      amount: '$8,200',
      method: 'Bank Transfer',
      date: 'May 16, 2026',
      status: 'Pending',
    },
    {
      txId: 'TXN-4818',
      tenant: 'Lisa Anderson',
      initials: 'LA',
      avatarBg: 'bg-warning-muted text-warning',
      amount: '$4,100',
      method: 'Auto-Debit',
      date: 'May 15, 2026',
      status: 'Failed',
    },
    {
      txId: 'TXN-4817',
      tenant: 'Robert Wilson',
      initials: 'RW',
      avatarBg: 'bg-danger-muted text-danger',
      amount: '$5,200',
      method: 'Bank Transfer',
      date: 'May 14, 2026',
      status: 'Completed',
    },
    {
      txId: 'TXN-4816',
      tenant: 'Anna Martinez',
      initials: 'AM',
      avatarBg: 'bg-blue-muted text-blue',
      amount: '$2,900',
      method: 'Credit Card',
      date: 'May 13, 2026',
      status: 'Completed',
    },
    {
      txId: 'TXN-4815',
      tenant: 'TechFlow Inc',
      initials: 'TF',
      avatarBg: 'bg-success-muted text-success',
      amount: '$6,500',
      method: 'Bank Transfer',
      date: 'May 12, 2026',
      status: 'Completed',
    },
    {
      txId: 'TXN-4814',
      tenant: 'Kevin Brown',
      initials: 'KB',
      avatarBg: 'bg-accent-muted text-accent',
      amount: '$3,800',
      method: 'Cash/Check',
      date: 'May 11, 2026',
      status: 'Pending',
    },
    {
      txId: 'TXN-4813',
      tenant: 'Sarah Park',
      initials: 'SP',
      avatarBg: 'bg-warning-muted text-warning',
      amount: '$4,800',
      method: 'Auto-Debit',
      date: 'May 10, 2026',
      status: 'Completed',
    },
  ]
</script>
