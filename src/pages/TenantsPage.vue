<template>
  <div class="space-y-6 animate-fade-in">
    <div
      class="flex flex-col md:flex-row md:items-center justify-between gap-4"
    >
      <div>
        <h1 class="text-2xl font-bold text-text-primary">Tenants</h1>
        <p class="text-sm text-text-muted mt-1">
          Manage tenant profiles and lease information
        </p>
      </div>
      <button class="btn btn-primary btn-sm">
        <UserPlus :size="14" /> Add Tenant
      </button>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard label="Total Tenants" value="289" color="blue"
        ><template #icon><Users :size="18" /></template
      ></StatCard>
      <StatCard label="Active Leases" value="276" color="success"
        ><template #icon><FileText :size="18" /></template
      ></StatCard>
      <StatCard
        label="Expiring Soon"
        value="12"
        color="warning"
        subtitle="Next 30 days"
        ><template #icon><Clock :size="18" /></template
      ></StatCard>
      <StatCard label="Outstanding Balance" value="$18,200" color="danger"
        ><template #icon><DollarSign :size="18" /></template
      ></StatCard>
    </div>

    <!-- Tenant Profiles -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <!-- Tenant List -->
      <div class="lg:col-span-2">
        <DashCard noPadding>
          <DataTable
            title="All Tenants"
            :columns="columns"
            :data="tenants"
            searchable
            searchPlaceholder="Search tenants..."
            :searchKeys="['name', 'unit', 'property']"
            :pageSize="6"
          >
            <template #cell-name="{ row }">
              <div
                class="flex items-center gap-3 cursor-pointer"
                @click="selectedTenant = row"
              >
                <div class="avatar w-8 h-8 text-xs" :class="row.avatarBg">
                  {{ row.initials }}
                </div>
                <div>
                  <p class="text-text-primary font-medium text-sm">
                    {{ row.name }}
                  </p>
                  <p class="text-[11px] text-text-muted">{{ row.email }}</p>
                </div>
              </div>
            </template>
            <template #cell-leaseStatus="{ value }">
              <span
                class="badge text-[11px]"
                :class="{
                  'badge-success': value === 'Active',
                  'badge-warning': value === 'Expiring',
                  'badge-danger': value === 'Expired',
                }"
                >{{ value }}</span
              >
            </template>
            <template #cell-balance="{ value }">
              <span
                :class="value === '$0' ? 'text-success' : 'text-danger'"
                class="font-medium"
                >{{ value }}</span
              >
            </template>
          </DataTable>
        </DashCard>
      </div>

      <!-- Tenant Detail Card -->
      <div>
        <DashCard
          :title="selectedTenant ? selectedTenant.name : 'Select a Tenant'"
          subtitle="Profile details"
        >
          <div v-if="selectedTenant" class="space-y-4">
            <div class="text-center pb-4 border-b border-border">
              <div
                class="avatar w-16 h-16 mx-auto text-xl"
                :class="selectedTenant.avatarBg"
              >
                {{ selectedTenant.initials }}
              </div>
              <h3 class="text-base font-semibold text-text-primary mt-3">
                {{ selectedTenant.name }}
              </h3>
              <p class="text-xs text-text-muted">{{ selectedTenant.email }}</p>
            </div>
            <div class="space-y-3">
              <div class="flex justify-between text-sm">
                <span class="text-text-muted">Unit</span
                ><span class="text-text-primary">{{
                  selectedTenant.unit
                }}</span>
              </div>
              <div class="flex justify-between text-sm">
                <span class="text-text-muted">Property</span
                ><span class="text-text-primary">{{
                  selectedTenant.property
                }}</span>
              </div>
              <div class="flex justify-between text-sm">
                <span class="text-text-muted">Lease Status</span
                ><span
                  class="badge text-[11px]"
                  :class="
                    selectedTenant.leaseStatus === 'Active'
                      ? 'badge-success'
                      : 'badge-warning'
                  "
                  >{{ selectedTenant.leaseStatus }}</span
                >
              </div>
              <div class="flex justify-between text-sm">
                <span class="text-text-muted">Monthly Rent</span
                ><span class="text-text-primary font-medium">{{
                  selectedTenant.rent
                }}</span>
              </div>
              <div class="flex justify-between text-sm">
                <span class="text-text-muted">Move-in Date</span
                ><span class="text-text-primary">{{
                  selectedTenant.moveIn
                }}</span>
              </div>
              <div class="flex justify-between text-sm">
                <span class="text-text-muted">Balance</span
                ><span
                  :class="
                    selectedTenant.balance === '$0'
                      ? 'text-success'
                      : 'text-danger'
                  "
                  class="font-medium"
                  >{{ selectedTenant.balance }}</span
                >
              </div>
            </div>
            <div class="pt-3 border-t border-border">
              <h4
                class="text-xs font-semibold text-text-muted uppercase tracking-wide mb-3"
              >
                Recent Activity
              </h4>
              <div class="space-y-2">
                <div
                  v-for="(act, i) in tenantActivity"
                  :key="i"
                  class="flex items-start gap-2 text-xs"
                >
                  <div
                    class="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 flex-shrink-0"
                  />
                  <div>
                    <p class="text-text-secondary">{{ act.action }}</p>
                    <p class="text-text-muted">{{ act.time }}</p>
                  </div>
                </div>
              </div>
            </div>
            <div class="flex gap-2">
              <button class="btn btn-secondary btn-sm flex-1">
                View Details
              </button>
              <button class="btn btn-primary btn-sm flex-1">
                Send Message
              </button>
            </div>
          </div>
          <div v-else class="empty-state py-12">
            <Users :size="40" class="text-text-muted/30 mb-3" />
            <p class="text-sm text-text-muted">
              Click on a tenant to view details
            </p>
          </div>
        </DashCard>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref } from 'vue'
  import StatCard from '@/components/shared/StatCard.vue'
  import DashCard from '@/components/shared/DashCard.vue'
  import DataTable from '@/components/shared/DataTable.vue'
  import { Users, FileText, Clock, DollarSign, UserPlus } from 'lucide-vue-next'

  const columns = [
    { key: 'name', label: 'Tenant' },
    { key: 'unit', label: 'Unit' },
    { key: 'property', label: 'Property' },
    { key: 'rent', label: 'Rent' },
    { key: 'leaseStatus', label: 'Lease' },
    { key: 'balance', label: 'Balance' },
  ]

  const tenants = [
    {
      name: 'John Smith',
      initials: 'JS',
      email: 'john@email.com',
      unit: '12B',
      property: 'Nexus Tower A',
      rent: '$3,500',
      leaseStatus: 'Active',
      balance: '$0',
      moveIn: 'Jan 15, 2024',
      avatarBg: 'bg-blue-muted text-blue',
    },
    {
      name: 'Emily Davis',
      initials: 'ED',
      email: 'emily@email.com',
      unit: '4A',
      property: 'Skyline Residences',
      rent: '$2,800',
      leaseStatus: 'Active',
      balance: '$0',
      moveIn: 'Mar 1, 2024',
      avatarBg: 'bg-success-muted text-success',
    },
    {
      name: 'Michael Chen',
      initials: 'MC',
      email: 'michael@email.com',
      unit: 'S-205',
      property: 'Metro Business',
      rent: '$8,200',
      leaseStatus: 'Expiring',
      balance: '$8,200',
      moveIn: 'Jun 10, 2023',
      avatarBg: 'bg-accent-muted text-accent',
    },
    {
      name: 'Lisa Anderson',
      initials: 'LA',
      email: 'lisa@email.com',
      unit: '8C',
      property: 'Nexus Tower B',
      rent: '$4,100',
      leaseStatus: 'Active',
      balance: '$4,100',
      moveIn: 'Sep 1, 2024',
      avatarBg: 'bg-warning-muted text-warning',
    },
    {
      name: 'Robert Wilson',
      initials: 'RW',
      email: 'robert@email.com',
      unit: '11A',
      property: 'Skyline Residences',
      rent: '$5,200',
      leaseStatus: 'Active',
      balance: '$0',
      moveIn: 'Feb 15, 2024',
      avatarBg: 'bg-danger-muted text-danger',
    },
    {
      name: 'Anna Martinez',
      initials: 'AM',
      email: 'anna@email.com',
      unit: '6D',
      property: 'Nexus Tower A',
      rent: '$2,900',
      leaseStatus: 'Active',
      balance: '$0',
      moveIn: 'Apr 20, 2024',
      avatarBg: 'bg-blue-muted text-blue',
    },
    {
      name: 'Kevin Brown',
      initials: 'KB',
      email: 'kevin@email.com',
      unit: 'S-110',
      property: 'Metro Business',
      rent: '$6,500',
      leaseStatus: 'Active',
      balance: '$0',
      moveIn: 'Nov 1, 2023',
      avatarBg: 'bg-success-muted text-success',
    },
    {
      name: 'Sarah Park',
      initials: 'SP',
      email: 'sarah@email.com',
      unit: '15F',
      property: 'The Pinnacle',
      rent: '$4,800',
      leaseStatus: 'Expiring',
      balance: '$0',
      moveIn: 'Jul 1, 2023',
      avatarBg: 'bg-accent-muted text-accent',
    },
  ]

  const selectedTenant = ref(tenants[0] as any)

  const tenantActivity = [
    { action: 'Rent payment received — $3,500', time: '2 days ago' },
    { action: 'Maintenance request submitted', time: '5 days ago' },
    { action: 'Lease renewal signed', time: '2 weeks ago' },
    { action: 'Parking spot assigned — P2-045', time: '1 month ago' },
  ]
</script>
