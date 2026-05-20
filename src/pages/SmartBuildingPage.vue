<template>
  <div class="space-y-6 animate-fade-in">
    <div
      class="flex flex-col md:flex-row md:items-center justify-between gap-4"
    >
      <div>
        <h1 class="text-2xl font-bold text-text-primary">
          Smart Building Monitoring
        </h1>
        <p class="text-sm text-text-muted mt-1">
          Real-time IoT analytics and system health
        </p>
      </div>
      <div class="flex items-center gap-2">
        <span class="badge badge-success text-[11px]"
          ><span
            class="w-1.5 h-1.5 rounded-full bg-success animate-pulse-soft inline-block"
          />
          Live Monitoring</span
        >
        <select class="select text-sm">
          <option>Nexus Tower A</option>
          <option>Nexus Tower B</option>
          <option>Skyline Residences</option>
        </select>
      </div>
    </div>

    <!-- Real-time Sensor Cards -->
    <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
      <div
        v-for="sensor in sensors"
        :key="sensor.label"
        class="card p-4 text-center group hover:border-accent/30 transition-all"
      >
        <component
          :is="sensor.icon"
          :size="20"
          class="mx-auto mb-2"
          :class="sensor.iconColor"
        />
        <p class="text-xs text-text-muted">{{ sensor.label }}</p>
        <p class="text-lg font-bold text-text-primary mt-0.5">
          {{ sensor.value }}
        </p>
        <p class="text-[10px] mt-1" :class="sensor.statusColor">
          {{ sensor.status }}
        </p>
      </div>
    </div>

    <!-- HVAC & Energy -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <DashCard
        title="HVAC Performance"
        subtitle="Temperature & cooling efficiency"
      >
        <template #actions
          ><span class="badge badge-success text-[11px]"
            >All Systems Normal</span
          ></template
        >
        <ChartWrapper
          type="line"
          :height="260"
          :series="hvacSeries"
          :options="hvacOptions"
        />
      </DashCard>
      <DashCard title="Energy Consumption" subtitle="24-hour usage pattern">
        <ChartWrapper
          type="area"
          :height="260"
          :series="energySeries"
          :options="energyOptions"
        />
      </DashCard>
    </div>

    <!-- Water & Temperature Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <DashCard title="Water Consumption" subtitle="Daily usage">
        <ChartWrapper
          type="bar"
          :height="240"
          :series="waterSeries"
          :options="waterOptions"
        />
      </DashCard>
      <DashCard title="Temperature Map" subtitle="Floor-by-floor">
        <div class="space-y-2">
          <div
            v-for="floor in tempMap"
            :key="floor.floor"
            class="flex items-center gap-3 p-2 rounded-lg hover:bg-bg-card-secondary transition-colors"
          >
            <span class="text-xs text-text-muted w-12">F{{ floor.floor }}</span>
            <div class="flex-1">
              <div class="progress-bar h-3 rounded-full">
                <div
                  class="progress-bar-fill rounded-full transition-all duration-500"
                  :style="{
                    width: ((floor.temp - 18) / 12) * 100 + '%',
                    backgroundColor:
                      floor.temp > 26
                        ? '#EF4444'
                        : floor.temp > 24
                          ? '#F59E0B'
                          : '#22C55E',
                  }"
                />
              </div>
            </div>
            <span
              class="text-sm font-medium w-12 text-right"
              :class="
                floor.temp > 26
                  ? 'text-danger'
                  : floor.temp > 24
                    ? 'text-warning'
                    : 'text-success'
              "
              >{{ floor.temp }}°C</span
            >
          </div>
        </div>
      </DashCard>
      <DashCard title="Smart Energy" subtitle="Solar & consumption">
        <ChartWrapper
          type="donut"
          :height="200"
          :series="[65, 35]"
          :options="solarDonut"
        />
        <div class="grid grid-cols-2 gap-3 mt-4">
          <div class="p-3 rounded-lg bg-bg-card-secondary text-center">
            <p class="text-[11px] text-text-muted">Grid Usage</p>
            <p class="text-sm font-bold text-blue">547 kWh</p>
          </div>
          <div class="p-3 rounded-lg bg-bg-card-secondary text-center">
            <p class="text-[11px] text-text-muted">Solar Generated</p>
            <p class="text-sm font-bold text-success">312 kWh</p>
          </div>
        </div>
      </DashCard>
    </div>

    <!-- IoT Device Status -->
    <DashCard title="IoT Device Status" subtitle="156 connected devices">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div
          v-for="device in devices"
          :key="device.name"
          class="p-4 rounded-xl border border-border hover:border-accent/20 transition-all"
        >
          <div class="flex items-center justify-between mb-3">
            <component :is="device.icon" :size="18" :class="device.color" />
            <div
              class="w-2 h-2 rounded-full"
              :class="
                device.online ? 'bg-success animate-pulse-soft' : 'bg-danger'
              "
            />
          </div>
          <p class="text-sm font-medium text-text-primary">{{ device.name }}</p>
          <p class="text-xs text-text-muted mt-0.5">
            {{ device.count }} devices
          </p>
          <div
            class="mt-2 flex items-center gap-1.5 text-[11px]"
            :class="device.online ? 'text-success' : 'text-danger'"
          >
            {{
              device.online
                ? device.count + ' online'
                : device.offlineCount + ' offline'
            }}
          </div>
        </div>
      </div>
    </DashCard>
  </div>
</template>

<script setup lang="ts">
  import DashCard from '@/components/shared/DashCard.vue'
  import ChartWrapper from '@/components/shared/ChartWrapper.vue'
  import {
    Thermometer,
    Droplets,
    Zap,
    Wind,
    Gauge,
    Eye,
    Wifi,
    Lock,
    Camera,
    Speaker,
    Sun,
    Lightbulb,
  } from 'lucide-vue-next'

  const sensors = [
    {
      label: 'Temperature',
      value: '23.4°C',
      icon: Thermometer,
      iconColor: 'text-blue',
      status: 'Normal',
      statusColor: 'text-success',
    },
    {
      label: 'Humidity',
      value: '62%',
      icon: Droplets,
      iconColor: 'text-blue',
      status: 'Normal',
      statusColor: 'text-success',
    },
    {
      label: 'Electricity',
      value: '847 kW',
      icon: Zap,
      iconColor: 'text-warning',
      status: 'Peak',
      statusColor: 'text-warning',
    },
    {
      label: 'HVAC Load',
      value: '68%',
      icon: Wind,
      iconColor: 'text-success',
      status: 'Optimal',
      statusColor: 'text-success',
    },
    {
      label: 'Air Quality',
      value: '42 AQI',
      icon: Gauge,
      iconColor: 'text-success',
      status: 'Good',
      statusColor: 'text-success',
    },
    {
      label: 'Occupancy',
      value: '1,247',
      icon: Eye,
      iconColor: 'text-accent',
      status: 'Active',
      statusColor: 'text-accent',
    },
  ]

  const hvacSeries = [
    {
      name: 'Set Point',
      data: [22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22],
    },
    {
      name: 'Actual Temp',
      data: [
        21.5, 22.1, 22.3, 23.1, 23.4, 23.2, 22.8, 22.4, 22.1, 21.9, 22.0, 22.2,
      ],
    },
    {
      name: 'Outside Temp',
      data: [18, 19, 21, 24, 27, 28, 28, 27, 25, 23, 20, 18],
    },
  ]
  const hvacOptions = {
    xaxis: {
      categories: [
        '6AM',
        '7AM',
        '8AM',
        '9AM',
        '10AM',
        '11AM',
        '12PM',
        '1PM',
        '2PM',
        '3PM',
        '4PM',
        '5PM',
      ],
    },
    yaxis: { title: { text: 'Temperature (°C)', style: { color: '#9CA3AF' } } },
    colors: ['#3B82F6', '#C6A969', '#6B7280'],
    stroke: { dashArray: [8, 0, 4] },
  }

  const energySeries = [
    {
      name: 'Consumption',
      data: [
        320, 280, 240, 230, 250, 380, 520, 680, 780, 820, 850, 840, 800, 780,
        790, 810, 830, 770, 680, 520, 440, 380, 350, 330,
      ],
    },
  ]
  const energyOptions = {
    xaxis: { categories: Array.from({ length: 24 }, (_, i) => `${i}:00`) },
    yaxis: { labels: { formatter: (v: number) => v + ' kW' } },
    fill: { type: 'gradient', gradient: { opacityFrom: 0.5, opacityTo: 0.05 } },
    colors: ['#F59E0B'],
  }

  const waterSeries = [
    { name: 'Usage', data: [180, 220, 310, 280, 260, 195, 165] },
  ]
  const waterOptions = {
    xaxis: { categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] },
    yaxis: { labels: { formatter: (v: number) => v + 'L' } },
    plotOptions: { bar: { borderRadius: 6, columnWidth: '50%' } },
    colors: ['#3B82F6'],
  }

  const tempMap = [
    { floor: 1, temp: 22 },
    { floor: 3, temp: 23 },
    { floor: 5, temp: 24 },
    { floor: 8, temp: 23.5 },
    { floor: 10, temp: 25 },
    { floor: 12, temp: 27 },
    { floor: 15, temp: 24 },
    { floor: 18, temp: 22.5 },
    { floor: 20, temp: 23 },
  ]

  const solarDonut = {
    labels: ['Grid Power', 'Solar Power'],
    colors: ['#3B82F6', '#22C55E'],
    plotOptions: {
      pie: {
        donut: {
          size: '72%',
          labels: {
            show: true,
            total: { show: true, label: 'Solar Share', formatter: () => '35%' },
            value: { fontSize: '18px', fontWeight: 700, color: '#F5F7FA' },
          },
        },
      },
    },
    legend: { show: false },
  }

  const devices = [
    {
      name: 'HVAC Sensors',
      count: 48,
      icon: Thermometer,
      color: 'text-blue',
      online: true,
      offlineCount: 0,
    },
    {
      name: 'Smart Locks',
      count: 32,
      icon: Lock,
      color: 'text-accent',
      online: true,
      offlineCount: 0,
    },
    {
      name: 'Security Cameras',
      count: 24,
      icon: Camera,
      color: 'text-danger',
      online: true,
      offlineCount: 0,
    },
    {
      name: 'Lighting Controls',
      count: 18,
      icon: Lightbulb,
      color: 'text-warning',
      online: true,
      offlineCount: 0,
    },
    {
      name: 'Water Meters',
      count: 12,
      icon: Droplets,
      color: 'text-blue',
      online: true,
      offlineCount: 0,
    },
    {
      name: 'Fire Sensors',
      count: 14,
      icon: Speaker,
      color: 'text-danger',
      online: true,
      offlineCount: 0,
    },
    {
      name: 'Occupancy Sensors',
      count: 6,
      icon: Eye,
      color: 'text-success',
      online: false,
      offlineCount: 2,
    },
    {
      name: 'WiFi Access Points',
      count: 2,
      icon: Wifi,
      color: 'text-accent',
      online: true,
      offlineCount: 0,
    },
  ]
</script>
