<template>
  <div class="space-y-6 animate-fade-in">
    <div
      class="flex flex-col md:flex-row md:items-center justify-between gap-4"
    >
      <div>
        <h1 class="text-2xl font-bold text-text-primary">
          Financial Analytics
        </h1>
        <p class="text-sm text-text-muted mt-1">
          Comprehensive financial performance insights
        </p>
      </div>
      <div class="flex items-center gap-2">
        <div class="tab-list">
          <button
            v-for="p in ['Monthly', 'Quarterly', 'Yearly']"
            :key="p"
            class="tab-item"
            :class="{ active: period === p }"
            @click="period = p"
          >
            {{ p }}
          </button>
        </div>
        <button class="btn btn-secondary btn-sm">
          <Download :size="14" /> Report
        </button>
      </div>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        label="Net Operating Income"
        value="$159,130"
        color="accent"
        trend="+15.2%"
        trendDirection="up"
        ><template #icon><TrendingUp :size="18" /></template
      ></StatCard>
      <StatCard
        label="ROI"
        value="18.4%"
        color="success"
        trend="+2.1%"
        trendDirection="up"
        ><template #icon><Target :size="18" /></template
      ></StatCard>
      <StatCard label="Cap Rate" value="6.7%" color="blue"
        ><template #icon><Percent :size="18" /></template
      ></StatCard>
      <StatCard
        label="Profit Margin"
        value="55.9%"
        color="accent"
        trend="+3.8%"
        trendDirection="up"
        ><template #icon><DollarSign :size="18" /></template
      ></StatCard>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <DashCard title="Revenue vs Expenses" subtitle="12-month comparison">
        <ChartWrapper
          type="area"
          :height="300"
          :series="revenueVsExpenses"
          :options="rvOptions"
        />
      </DashCard>
      <DashCard title="Net Income Trend" subtitle="Monthly profit">
        <ChartWrapper
          type="bar"
          :height="300"
          :series="netIncome"
          :options="niOptions"
        />
      </DashCard>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <DashCard title="Revenue by Property" subtitle="Contribution analysis">
        <ChartWrapper
          type="donut"
          :height="240"
          :series="[38, 25, 18, 12, 7]"
          :options="propertyDonut"
        />
      </DashCard>
      <DashCard title="Occupancy vs Profit" subtitle="Correlation analysis">
        <ChartWrapper
          type="scatter"
          :height="240"
          :series="scatterData"
          :options="scatterOptions"
        />
      </DashCard>
      <DashCard title="Financial KPIs" subtitle="Key performance metrics">
        <div class="space-y-4">
          <div v-for="kpi in kpis" :key="kpi.label">
            <div class="flex justify-between text-sm mb-1.5">
              <span class="text-text-secondary">{{ kpi.label }}</span>
              <span class="text-text-primary font-medium">{{ kpi.value }}</span>
            </div>
            <div class="progress-bar">
              <div
                class="progress-bar-fill"
                :style="{
                  width: kpi.percent + '%',
                  backgroundColor: kpi.color,
                }"
              />
            </div>
          </div>
        </div>
      </DashCard>
    </div>

    <DashCard title="Property Performance Summary" noPadding>
      <DataTable :columns="perfCols" :data="perfData" :pageSize="6">
        <template #cell-property="{ value }"
          ><span class="text-text-primary font-medium">{{
            value
          }}</span></template
        >
        <template #cell-revenue="{ value }"
          ><span class="text-success font-medium">{{ value }}</span></template
        >
        <template #cell-expenses="{ value }"
          ><span class="text-danger font-medium">{{ value }}</span></template
        >
        <template #cell-noi="{ value }"
          ><span class="text-text-primary font-bold">{{
            value
          }}</span></template
        >
        <template #cell-roi="{ value }"
          ><span
            class="badge text-[11px]"
            :class="parseFloat(value) >= 15 ? 'badge-success' : 'badge-warning'"
            >{{ value }}</span
          ></template
        >
      </DataTable>
    </DashCard>
  </div>
</template>

<script setup lang="ts">
  import { ref } from 'vue'
  import StatCard from '@/components/shared/StatCard.vue'
  import DashCard from '@/components/shared/DashCard.vue'
  import ChartWrapper from '@/components/shared/ChartWrapper.vue'
  import DataTable from '@/components/shared/DataTable.vue'
  import {
    TrendingUp,
    Target,
    Percent,
    DollarSign,
    Download,
  } from 'lucide-vue-next'

  const period = ref('Monthly')
  const months = [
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
  ]

  const revenueVsExpenses = [
    {
      name: 'Revenue',
      data: [185, 192, 210, 198, 225, 240, 235, 252, 260, 271, 278, 285],
    },
    {
      name: 'Expenses',
      data: [95, 98, 102, 96, 105, 110, 108, 115, 118, 120, 122, 125],
    },
  ]
  const rvOptions = {
    xaxis: { categories: months },
    yaxis: { labels: { formatter: (v: number) => '$' + v + 'k' } },
    fill: { type: 'gradient', gradient: { opacityFrom: 0.3, opacityTo: 0.05 } },
    colors: ['#22C55E', '#EF4444'],
  }

  const netIncome = [
    {
      name: 'Net Income',
      data: [90, 94, 108, 102, 120, 130, 127, 137, 142, 151, 156, 160],
    },
  ]
  const niOptions = {
    xaxis: { categories: months },
    yaxis: { labels: { formatter: (v: number) => '$' + v + 'k' } },
    plotOptions: { bar: { borderRadius: 6, columnWidth: '55%' } },
    colors: ['#C6A969'],
  }

  const propertyDonut = {
    labels: [
      'Nexus Tower A',
      'Skyline Residences',
      'Metro Business',
      'Nexus Tower B',
      'Others',
    ],
    colors: ['#C6A969', '#3B82F6', '#22C55E', '#F59E0B', '#8B5CF6'],
    plotOptions: { pie: { donut: { size: '70%' } } },
  }

  const scatterData = [
    {
      name: 'Properties',
      data: [
        [88, 14.2],
        [92, 16.8],
        [94, 18.1],
        [96, 19.5],
        [97, 20.2],
        [100, 22.4],
      ],
    },
  ]
  const scatterOptions = {
    xaxis: {
      title: { text: 'Occupancy %', style: { color: '#9CA3AF' } },
      labels: { style: { colors: '#6B7280' } },
    },
    yaxis: { title: { text: 'ROI %', style: { color: '#9CA3AF' } } },
    colors: ['#C6A969'],
    markers: { size: 8 },
  }

  const kpis = [
    {
      label: 'Debt Service Coverage',
      value: '1.85x',
      percent: 85,
      color: '#22C55E',
    },
    {
      label: 'Operating Expense Ratio',
      value: '44.1%',
      percent: 44,
      color: '#3B82F6',
    },
    {
      label: 'Cash-on-Cash Return',
      value: '12.3%',
      percent: 62,
      color: '#C6A969',
    },
    { label: 'Vacancy Loss', value: '5.8%', percent: 6, color: '#F59E0B' },
    { label: 'Collection Rate', value: '96.2%', percent: 96, color: '#22C55E' },
  ]

  const perfCols = [
    { key: 'property', label: 'Property' },
    { key: 'revenue', label: 'Revenue' },
    { key: 'expenses', label: 'Expenses' },
    { key: 'noi', label: 'NOI' },
    { key: 'occupancy', label: 'Occupancy' },
    { key: 'roi', label: 'ROI' },
  ]
  const perfData = [
    {
      property: 'Nexus Tower A',
      revenue: '$128,200',
      expenses: '$52,400',
      noi: '$75,800',
      occupancy: '96%',
      roi: '19.5%',
    },
    {
      property: 'Skyline Residences',
      revenue: '$89,300',
      expenses: '$38,200',
      noi: '$51,100',
      occupancy: '94%',
      roi: '17.2%',
    },
    {
      property: 'Metro Business Park',
      revenue: '$62,800',
      expenses: '$28,500',
      noi: '$34,300',
      occupancy: '88%',
      roi: '14.8%',
    },
    {
      property: 'Nexus Tower B',
      revenue: '$95,100',
      expenses: '$41,200',
      noi: '$53,900',
      occupancy: '97%',
      roi: '20.1%',
    },
    {
      property: 'Harbor View Apartments',
      revenue: '$42,600',
      expenses: '$19,800',
      noi: '$22,800',
      occupancy: '91%',
      roi: '15.6%',
    },
    {
      property: 'The Pinnacle',
      revenue: '$76,400',
      expenses: '$32,100',
      noi: '$44,300',
      occupancy: '100%',
      roi: '22.4%',
    },
  ]
</script>
