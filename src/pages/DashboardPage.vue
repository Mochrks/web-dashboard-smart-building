<template>
  <div class="space-y-6 animate-fade-in">
    <!-- Header -->
    <div
      class="flex flex-col md:flex-row md:items-center justify-between gap-4"
    >
      <div>
        <h1 class="text-2xl font-bold text-text-primary">
          Good {{ greeting }}, Alexander
        </h1>
        <p class="text-sm text-text-muted mt-1">
          Here's what's happening across your properties today.
        </p>
      </div>
      <div class="flex items-center gap-2">
        <select class="select text-sm">
          <option>All Properties</option>
          <option>Nexus Tower A</option>
          <option>Skyline Residences</option>
          <option>Metro Business Park</option>
        </select>
        <button class="btn btn-primary btn-sm">
          <Download :size="14" />
          Export
        </button>
      </div>
    </div>

    <!-- KPI Row -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        label="Total Revenue"
        value="$284,530"
        trend="+12.5%"
        trendDirection="up"
        color="accent"
        subtitle="This month"
      >
        <template #icon><DollarSign :size="18" /></template>
      </StatCard>
      <StatCard
        label="Occupancy Rate"
        value="94.2%"
        trend="+2.3%"
        trendDirection="up"
        color="success"
        subtitle="326 / 346 units"
      >
        <template #icon><Building2 :size="18" /></template>
      </StatCard>
      <StatCard
        label="Active Tenants"
        value="289"
        trend="+8"
        trendDirection="up"
        color="blue"
        subtitle="5 new this month"
      >
        <template #icon><Users :size="18" /></template>
      </StatCard>
      <StatCard
        label="Pending Tasks"
        value="23"
        trend="-3"
        trendDirection="down"
        color="warning"
        subtitle="5 urgent"
      >
        <template #icon><Wrench :size="18" /></template>
      </StatCard>
    </div>

    <!-- Charts Row -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <!-- Revenue Chart -->
      <DashCard
        title="Revenue Overview"
        subtitle="Monthly revenue trend"
        class="lg:col-span-2"
      >
        <template #actions>
          <div class="tab-list">
            <button
              v-for="t in ['12M', '6M', '30D']"
              :key="t"
              class="tab-item"
              :class="{ active: revenueTab === t }"
              @click="revenueTab = t"
            >
              {{ t }}
            </button>
          </div>
        </template>
        <ChartWrapper
          type="area"
          :height="280"
          :series="revenueSeries"
          :options="revenueOptions"
        />
      </DashCard>

      <!-- Occupancy Donut -->
      <DashCard title="Occupancy Breakdown" subtitle="By property type">
        <ChartWrapper
          type="donut"
          :height="260"
          :series="occupancySeries"
          :options="occupancyOptions"
        />
        <div class="mt-4 space-y-2">
          <div
            v-for="(item, i) in occupancyLabels"
            :key="i"
            class="flex items-center justify-between text-sm"
          >
            <div class="flex items-center gap-2">
              <div
                class="w-2.5 h-2.5 rounded-full"
                :style="{ backgroundColor: occupancyColors[i] }"
              />
              <span class="text-text-secondary">{{ item }}</span>
            </div>
            <span class="text-text-primary font-medium"
              >{{ occupancyValues[i] }}%</span
            >
          </div>
        </div>
      </DashCard>
    </div>

    <!-- Middle Row -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <!-- Energy Monitoring -->
      <DashCard title="Energy Monitoring" subtitle="Real-time consumption">
        <template #actions>
          <span class="badge badge-success text-[11px]">
            <span
              class="w-1.5 h-1.5 rounded-full bg-success animate-pulse-soft inline-block"
            />
            Live
          </span>
        </template>
        <div class="space-y-4">
          <div v-for="meter in energyMeters" :key="meter.label">
            <div class="flex justify-between text-sm mb-1.5">
              <span class="text-text-secondary">{{ meter.label }}</span>
              <span class="text-text-primary font-medium">{{
                meter.value
              }}</span>
            </div>
            <div class="progress-bar">
              <div
                class="progress-bar-fill"
                :style="{
                  width: meter.percent + '%',
                  backgroundColor: meter.color,
                }"
              />
            </div>
          </div>
        </div>
      </DashCard>

      <!-- Building Status -->
      <DashCard title="Building Systems" subtitle="IoT device status">
        <div class="space-y-3">
          <div
            v-for="system in buildingSystems"
            :key="system.name"
            class="flex items-center justify-between p-3 rounded-lg bg-bg-card-secondary border border-border"
          >
            <div class="flex items-center gap-3">
              <div
                class="w-8 h-8 rounded-lg flex items-center justify-center"
                :class="system.iconBg"
              >
                <component :is="system.icon" :size="15" />
              </div>
              <div>
                <p class="text-sm font-medium text-text-primary">
                  {{ system.name }}
                </p>
                <p class="text-[11px] text-text-muted">{{ system.detail }}</p>
              </div>
            </div>
            <span class="badge text-[11px]" :class="system.badgeClass">{{
              system.status
            }}</span>
          </div>
        </div>
      </DashCard>

      <!-- Weather Widget -->
      <DashCard title="Weather & Environment" subtitle="Local conditions">
        <div class="text-center py-2">
          <div class="flex items-center justify-center gap-3 mb-3">
            <CloudSun :size="40" class="text-accent" />
            <div>
              <p class="text-3xl font-bold text-text-primary">28°C</p>
              <p class="text-xs text-text-muted">Partly Cloudy</p>
            </div>
          </div>
          <div class="grid grid-cols-3 gap-3 mt-4">
            <div class="p-3 rounded-lg bg-bg-card-secondary">
              <p class="text-[11px] text-text-muted">Humidity</p>
              <p class="text-sm font-semibold text-text-primary mt-0.5">62%</p>
            </div>
            <div class="p-3 rounded-lg bg-bg-card-secondary">
              <p class="text-[11px] text-text-muted">Wind</p>
              <p class="text-sm font-semibold text-text-primary mt-0.5">
                12 km/h
              </p>
            </div>
            <div class="p-3 rounded-lg bg-bg-card-secondary">
              <p class="text-[11px] text-text-muted">AQI</p>
              <p class="text-sm font-semibold text-success mt-0.5">Good</p>
            </div>
          </div>
        </div>
      </DashCard>
    </div>

    <!-- Bottom Row -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <!-- Maintenance Alerts -->
      <DashCard
        title="Maintenance Alerts"
        subtitle="Requires attention"
        noPadding
      >
        <div class="divide-y divide-border">
          <div
            v-for="alert in maintenanceAlerts"
            :key="alert.id"
            class="flex items-center gap-4 p-4 hover:bg-bg-hover transition-colors cursor-pointer"
          >
            <div
              class="w-10 h-10 rounded-xl flex items-center justify-center"
              :class="alert.iconBg"
            >
              <component :is="alert.icon" :size="16" />
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-sm font-medium text-text-primary">
                {{ alert.title }}
              </p>
              <p class="text-xs text-text-muted mt-0.5">
                {{ alert.location }} · {{ alert.time }}
              </p>
            </div>
            <span class="badge text-[11px]" :class="alert.badgeClass">{{
              alert.priority
            }}</span>
          </div>
        </div>
      </DashCard>

      <!-- Recent Activity Feed -->
      <DashCard title="Activity Feed" subtitle="Latest actions" noPadding>
        <div class="divide-y divide-border">
          <div
            v-for="activity in activityFeed"
            :key="activity.id"
            class="flex items-start gap-3 p-4 hover:bg-bg-hover transition-colors"
          >
            <div class="avatar text-xs" :class="activity.avatarBg">
              {{ activity.initials }}
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-sm text-text-secondary">
                <span class="font-medium text-text-primary">{{
                  activity.user
                }}</span>
                {{ activity.action }}
              </p>
              <p class="text-[11px] text-text-muted mt-1">
                {{ activity.time }}
              </p>
            </div>
          </div>
        </div>
      </DashCard>
    </div>

    <!-- Recent Transactions -->
    <DashCard
      title="Recent Transactions"
      subtitle="Latest payment activity"
      noPadding
    >
      <DataTable
        :columns="txColumns"
        :data="txData"
        :searchable="true"
        searchPlaceholder="Search transactions..."
        :searchKeys="['tenant', 'property']"
        :pageSize="5"
      >
        <template #cell-tenant="{ row }">
          <div class="flex items-center gap-2">
            <div class="avatar w-7 h-7 text-[10px] bg-accent-muted text-accent">
              {{ row.initials }}
            </div>
            <span class="text-text-primary font-medium">{{ row.tenant }}</span>
          </div>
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
  import { ref, computed } from 'vue'
  import StatCard from '@/components/shared/StatCard.vue'
  import DashCard from '@/components/shared/DashCard.vue'
  import ChartWrapper from '@/components/shared/ChartWrapper.vue'
  import DataTable from '@/components/shared/DataTable.vue'
  import {
    DollarSign,
    Building2,
    Users,
    Wrench,
    Download,
    Thermometer,
    Droplets,
    Zap,
    Wifi,
    Shield,
    Wind,
    CloudSun,
    AlertTriangle,
    Clock,
    CheckCircle2,
  } from 'lucide-vue-next'

  const revenueTab = ref('12M')

  const greeting = computed(() => {
    const h = new Date().getHours()
    if (h < 12) return 'morning'
    if (h < 17) return 'afternoon'
    return 'evening'
  })

  // Revenue chart
  const revenueSeries = [
    {
      name: 'Revenue',
      data: [
        185000, 192000, 210000, 198000, 225000, 240000, 235000, 252000, 260000,
        271000, 278000, 284530,
      ],
    },
    {
      name: 'Expenses',
      data: [
        95000, 98000, 102000, 96000, 105000, 110000, 108000, 115000, 118000,
        120000, 122000, 125000,
      ],
    },
  ]
  const revenueOptions = {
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
      labels: {
        formatter: (val: number) => '$' + (val / 1000).toFixed(0) + 'k',
      },
    },
    fill: { type: 'gradient', gradient: { opacityFrom: 0.4, opacityTo: 0.05 } },
    tooltip: { y: { formatter: (val: number) => '$' + val.toLocaleString() } },
  }

  // Occupancy donut
  const occupancySeries = [45, 28, 18, 9]
  const occupancyLabels = ['Residential', 'Commercial', 'Retail', 'Storage']
  const occupancyColors = ['#C6A969', '#3B82F6', '#22C55E', '#F59E0B']
  const occupancyValues = [96, 92, 88, 100]
  const occupancyOptions = {
    labels: occupancyLabels,
    colors: occupancyColors,
    plotOptions: {
      pie: {
        donut: {
          size: '72%',
          labels: {
            show: true,
            total: {
              show: true,
              label: 'Total',
              fontSize: '13px',
              color: '#9CA3AF',
              formatter: () => '94.2%',
            },
            value: { fontSize: '20px', fontWeight: 700, color: '#F5F7FA' },
          },
        },
      },
    },
    legend: { show: false },
  }

  // Energy meters
  const energyMeters = [
    { label: 'Electricity', value: '847 kWh', percent: 72, color: '#F59E0B' },
    { label: 'Water', value: '2,340 L', percent: 54, color: '#3B82F6' },
    { label: 'HVAC Load', value: '68%', percent: 68, color: '#22C55E' },
    {
      label: 'Solar Generation',
      value: '312 kWh',
      percent: 85,
      color: '#C6A969',
    },
  ]

  // Building systems
  const buildingSystems = [
    {
      name: 'HVAC System',
      detail: '24 units active',
      icon: Thermometer,
      iconBg: 'bg-blue-muted text-blue',
      status: 'Optimal',
      badgeClass: 'badge-success',
    },
    {
      name: 'Smart Elevators',
      detail: '8/8 operational',
      icon: Wind,
      iconBg: 'bg-success-muted text-success',
      status: 'Active',
      badgeClass: 'badge-success',
    },
    {
      name: 'Fire Safety',
      detail: 'All sensors OK',
      icon: Shield,
      iconBg: 'bg-accent-muted text-accent',
      status: 'Normal',
      badgeClass: 'badge-success',
    },
    {
      name: 'Water System',
      detail: 'Pressure: 42 PSI',
      icon: Droplets,
      iconBg: 'bg-warning-muted text-warning',
      status: 'Warning',
      badgeClass: 'badge-warning',
    },
    {
      name: 'IoT Network',
      detail: '156 devices',
      icon: Wifi,
      iconBg: 'bg-blue-muted text-blue',
      status: 'Online',
      badgeClass: 'badge-success',
    },
  ]

  // Maintenance alerts
  const maintenanceAlerts = [
    {
      id: 1,
      title: 'HVAC Unit #3 malfunction',
      location: 'Tower A - Floor 12',
      time: '25 min ago',
      priority: 'Urgent',
      icon: AlertTriangle,
      iconBg: 'bg-danger-muted text-danger',
      badgeClass: 'badge-danger',
    },
    {
      id: 2,
      title: 'Elevator B inspection due',
      location: 'Tower B - Lobby',
      time: '1 hr ago',
      priority: 'Medium',
      icon: Clock,
      iconBg: 'bg-warning-muted text-warning',
      badgeClass: 'badge-warning',
    },
    {
      id: 3,
      title: 'Parking sensor offline',
      location: 'Basement P2',
      time: '3 hrs ago',
      priority: 'Low',
      icon: Wifi,
      iconBg: 'bg-blue-muted text-blue',
      badgeClass: 'badge-blue',
    },
    {
      id: 4,
      title: 'Water leak detected',
      location: 'Tower A - Floor 3',
      time: '4 hrs ago',
      priority: 'Urgent',
      icon: Droplets,
      iconBg: 'bg-danger-muted text-danger',
      badgeClass: 'badge-danger',
    },
  ]

  // Activity feed
  const activityFeed = [
    {
      id: 1,
      user: 'Sarah Chen',
      initials: 'SC',
      action: 'approved maintenance request #1247',
      time: '5 minutes ago',
      avatarBg: 'bg-blue-muted text-blue',
    },
    {
      id: 2,
      user: 'James Park',
      initials: 'JP',
      action: 'submitted lease renewal for Unit 12B',
      time: '20 minutes ago',
      avatarBg: 'bg-success-muted text-success',
    },
    {
      id: 3,
      user: 'Maria Lopez',
      initials: 'ML',
      action: 'updated tenant information for Suite 4A',
      time: '1 hour ago',
      avatarBg: 'bg-accent-muted text-accent',
    },
    {
      id: 4,
      user: 'David Kim',
      initials: 'DK',
      action: 'completed work order #892',
      time: '2 hours ago',
      avatarBg: 'bg-warning-muted text-warning',
    },
    {
      id: 5,
      user: 'System',
      initials: 'SY',
      action: 'auto-generated monthly energy report',
      time: '3 hours ago',
      avatarBg: 'bg-bg-hover text-text-muted',
    },
  ]

  // Transaction data
  const txColumns = [
    { key: 'tenant', label: 'Tenant' },
    { key: 'property', label: 'Property' },
    { key: 'unit', label: 'Unit' },
    { key: 'amount', label: 'Amount' },
    { key: 'date', label: 'Date' },
    { key: 'status', label: 'Status' },
  ]
  const txData = [
    {
      tenant: 'John Smith',
      initials: 'JS',
      property: 'Nexus Tower A',
      unit: '12B',
      amount: '$3,500',
      date: 'May 18, 2026',
      status: 'Paid',
    },
    {
      tenant: 'Emily Davis',
      initials: 'ED',
      property: 'Skyline Residences',
      unit: '4A',
      amount: '$2,800',
      date: 'May 17, 2026',
      status: 'Paid',
    },
    {
      tenant: 'Michael Chen',
      initials: 'MC',
      property: 'Metro Business Park',
      unit: 'S-205',
      amount: '$8,200',
      date: 'May 16, 2026',
      status: 'Pending',
    },
    {
      tenant: 'Lisa Anderson',
      initials: 'LA',
      property: 'Nexus Tower B',
      unit: '8C',
      amount: '$4,100',
      date: 'May 15, 2026',
      status: 'Overdue',
    },
    {
      tenant: 'Robert Wilson',
      initials: 'RW',
      property: 'Skyline Residences',
      unit: '11A',
      amount: '$3,200',
      date: 'May 14, 2026',
      status: 'Paid',
    },
    {
      tenant: 'Anna Martinez',
      initials: 'AM',
      property: 'Nexus Tower A',
      unit: '6D',
      amount: '$2,900',
      date: 'May 13, 2026',
      status: 'Paid',
    },
    {
      tenant: 'Kevin Brown',
      initials: 'KB',
      property: 'Metro Business Park',
      unit: 'S-110',
      amount: '$6,500',
      date: 'May 12, 2026',
      status: 'Pending',
    },
  ]
</script>
