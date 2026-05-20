<template>
  <div class="space-y-6 animate-fade-in">
    <div
      class="flex flex-col md:flex-row md:items-center justify-between gap-4"
    >
      <div>
        <h1 class="text-2xl font-bold text-text-primary">Security Center</h1>
        <p class="text-sm text-text-muted mt-1">
          Monitor security systems and access control
        </p>
      </div>
      <div class="flex items-center gap-2">
        <span class="badge badge-success text-[11px]"
          ><span
            class="w-1.5 h-1.5 rounded-full bg-success animate-pulse-soft inline-block"
          />
          Systems Armed</span
        >
        <button class="btn btn-secondary btn-sm">
          <AlertTriangle :size="14" /> Report Incident
        </button>
      </div>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard label="Active Cameras" value="24/24" color="success"
        ><template #icon><Camera :size="18" /></template
      ></StatCard>
      <StatCard label="Access Events" value="342" color="blue" subtitle="Today"
        ><template #icon><KeyRound :size="18" /></template
      ></StatCard>
      <StatCard label="Alerts" value="3" color="warning"
        ><template #icon><AlertTriangle :size="18" /></template
      ></StatCard>
      <StatCard label="Visitors Today" value="47" color="accent"
        ><template #icon><UserCheck :size="18" /></template
      ></StatCard>
    </div>

    <!-- CCTV Grid -->
    <DashCard title="CCTV Monitoring" subtitle="Live camera feeds">
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div
          v-for="cam in cameras"
          :key="cam.id"
          class="relative rounded-xl overflow-hidden bg-bg-card-secondary aspect-video group cursor-pointer border border-border hover:border-accent/30 transition-all"
        >
          <div class="absolute inset-0 flex items-center justify-center">
            <Camera :size="32" class="text-text-muted/20" />
          </div>
          <div class="absolute top-2 left-2 flex items-center gap-1">
            <span
              class="w-2 h-2 rounded-full animate-pulse-soft"
              :class="cam.online ? 'bg-success' : 'bg-danger'"
            />
            <span
              class="text-[10px] text-text-primary bg-black/50 px-1.5 py-0.5 rounded"
              >{{ cam.name }}</span
            >
          </div>
          <div class="absolute bottom-2 right-2">
            <span
              class="text-[10px] text-text-muted bg-black/50 px-1.5 py-0.5 rounded font-mono"
              >{{ cam.resolution }}</span
            >
          </div>
        </div>
      </div>
    </DashCard>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <!-- Access Logs -->
      <DashCard
        title="Recent Access Logs"
        subtitle="Smart lock activity"
        noPadding
      >
        <div class="divide-y divide-border max-h-80 overflow-y-auto">
          <div
            v-for="log in accessLogs"
            :key="log.id"
            class="flex items-center gap-3 p-4 hover:bg-bg-hover transition-colors"
          >
            <div
              class="w-8 h-8 rounded-lg flex items-center justify-center"
              :class="log.iconBg"
            >
              <component :is="log.icon" :size="14" />
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-sm text-text-primary font-medium">
                {{ log.name }}
              </p>
              <p class="text-[11px] text-text-muted">
                {{ log.location }} · {{ log.method }}
              </p>
            </div>
            <div class="text-right">
              <span class="badge text-[10px]" :class="log.statusClass">{{
                log.status
              }}</span>
              <p class="text-[11px] text-text-muted mt-0.5">{{ log.time }}</p>
            </div>
          </div>
        </div>
      </DashCard>

      <!-- Incidents -->
      <DashCard title="Security Incidents" subtitle="Recent alerts" noPadding>
        <div class="divide-y divide-border">
          <div
            v-for="inc in incidents"
            :key="inc.id"
            class="p-4 hover:bg-bg-hover transition-colors cursor-pointer"
          >
            <div class="flex items-start justify-between mb-2">
              <span class="badge text-[11px]" :class="inc.severityClass">{{
                inc.severity
              }}</span>
              <span class="text-[11px] text-text-muted">{{ inc.time }}</span>
            </div>
            <p class="text-sm font-medium text-text-primary">{{ inc.title }}</p>
            <p class="text-xs text-text-muted mt-1">{{ inc.description }}</p>
            <div class="flex items-center gap-2 mt-2">
              <span class="badge text-[10px]" :class="inc.resolvedClass">{{
                inc.resolved
              }}</span>
            </div>
          </div>
        </div>
      </DashCard>
    </div>

    <!-- Visitor Analytics -->
    <DashCard title="Visitor Analytics" subtitle="Weekly visitor patterns">
      <ChartWrapper
        type="bar"
        :height="260"
        :series="visitorSeries"
        :options="visitorOptions"
      />
    </DashCard>
  </div>
</template>

<script setup lang="ts">
  import StatCard from '@/components/shared/StatCard.vue'
  import DashCard from '@/components/shared/DashCard.vue'
  import ChartWrapper from '@/components/shared/ChartWrapper.vue'
  import {
    Camera,
    KeyRound,
    AlertTriangle,
    UserCheck,
    Lock,
    Unlock,
    ShieldCheck,
    ShieldAlert,
  } from 'lucide-vue-next'

  const cameras = [
    { id: 1, name: 'Main Lobby', online: true, resolution: '4K' },
    { id: 2, name: 'Parking P1', online: true, resolution: '1080p' },
    { id: 3, name: 'East Entrance', online: true, resolution: '4K' },
    { id: 4, name: 'Pool Area', online: true, resolution: '1080p' },
    { id: 5, name: 'Elevator Hall', online: true, resolution: '1080p' },
    { id: 6, name: 'Roof Access', online: true, resolution: '4K' },
    { id: 7, name: 'Loading Dock', online: true, resolution: '1080p' },
    { id: 8, name: 'Emergency Exit', online: true, resolution: '1080p' },
  ]

  const accessLogs = [
    {
      id: 1,
      name: 'John Smith',
      location: 'Main Entrance',
      method: 'Key Card',
      status: 'Granted',
      statusClass: 'badge-success',
      icon: Unlock,
      iconBg: 'bg-success-muted text-success',
      time: '2 min ago',
    },
    {
      id: 2,
      name: 'Unknown',
      location: 'Parking P2',
      method: 'Key Card #1247',
      status: 'Denied',
      statusClass: 'badge-danger',
      icon: Lock,
      iconBg: 'bg-danger-muted text-danger',
      time: '15 min ago',
    },
    {
      id: 3,
      name: 'Emily Davis',
      location: 'Floor 4',
      method: 'PIN Code',
      status: 'Granted',
      statusClass: 'badge-success',
      icon: Unlock,
      iconBg: 'bg-success-muted text-success',
      time: '22 min ago',
    },
    {
      id: 4,
      name: 'Delivery Service',
      location: 'Loading Dock',
      method: 'Visitor Pass',
      status: 'Granted',
      statusClass: 'badge-success',
      icon: ShieldCheck,
      iconBg: 'bg-accent-muted text-accent',
      time: '45 min ago',
    },
    {
      id: 5,
      name: 'Michael Chen',
      location: 'Suite S-205',
      method: 'Key Card',
      status: 'Granted',
      statusClass: 'badge-success',
      icon: Unlock,
      iconBg: 'bg-success-muted text-success',
      time: '1 hr ago',
    },
    {
      id: 6,
      name: 'Unknown',
      location: 'Roof Access',
      method: 'Key Card #0892',
      status: 'Denied',
      statusClass: 'badge-danger',
      icon: ShieldAlert,
      iconBg: 'bg-danger-muted text-danger',
      time: '2 hrs ago',
    },
  ]

  const incidents = [
    {
      id: 1,
      title: 'Unauthorized Access Attempt',
      description:
        'Unknown key card attempted roof access. Card has been flagged.',
      severity: 'High',
      severityClass: 'badge-danger',
      time: '2 hrs ago',
      resolved: 'Under Investigation',
      resolvedClass: 'badge-warning',
    },
    {
      id: 2,
      title: 'Fire Alarm — False Alarm',
      description:
        'Smoke detector triggered in floor 7 kitchen area. Confirmed false alarm.',
      severity: 'Medium',
      severityClass: 'badge-warning',
      time: '5 hrs ago',
      resolved: 'Resolved',
      resolvedClass: 'badge-success',
    },
    {
      id: 3,
      title: 'CCTV Blind Spot Detected',
      description:
        'Camera 3 angle drift detected. Maintenance scheduled for recalibration.',
      severity: 'Low',
      severityClass: 'badge-blue',
      time: '1 day ago',
      resolved: 'Scheduled',
      resolvedClass: 'badge-blue',
    },
  ]

  const visitorSeries = [
    { name: 'Visitors', data: [32, 45, 38, 52, 47, 28, 15] },
    { name: 'Deliveries', data: [12, 18, 15, 22, 20, 8, 3] },
  ]
  const visitorOptions = {
    xaxis: { categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] },
    plotOptions: { bar: { borderRadius: 6, columnWidth: '55%' } },
    colors: ['#C6A969', '#3B82F6'],
  }
</script>
