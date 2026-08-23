<template>
  <div class="space-y-6 animate-fade-in">
    <!-- Header -->
    <div
      class="flex flex-col md:flex-row md:items-center justify-between gap-4"
    >
      <div>
        <h1 class="text-2xl font-bold text-text-primary">System Settings</h1>
        <p class="text-sm text-text-muted mt-1">
          Configure property parameters, IoT alert thresholds, and third-party
          API keys
        </p>
      </div>
      <button
        class="btn btn-primary btn-sm flex items-center gap-2"
        @click="saveSettings"
      >
        <Save :size="14" />
        Save Configuration
      </button>
    </div>

    <!-- Tabs switcher -->
    <div class="w-full overflow-x-auto pb-2 -mb-2 scrollbar-none">
      <div class="tab-list flex w-max">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          class="tab-item flex-none text-center"
          :class="{ active: activeTab === tab.id }"
          @click="activeTab = tab.id"
        >
          <span class="flex items-center justify-center gap-2">
            <component :is="tab.icon" :size="14" />
            {{ tab.name }}
          </span>
        </button>
      </div>
    </div>

    <!-- Tab Contents -->
    <div class="grid grid-cols-1 gap-6">
      <!-- Account Settings -->
      <DashCard
        v-if="activeTab === 'account'"
        title="Account Profile"
        subtitle="Manage your personal information and security"
      >
        <div class="flex flex-col md:flex-row gap-6 mt-4">
          <!-- Avatar -->
          <div class="flex flex-col items-center gap-3">
            <div
              class="w-20 h-20 rounded-full bg-accent/20 text-accent flex items-center justify-center text-2xl font-bold"
            >
              AM
            </div>
            <button class="btn btn-secondary btn-sm">Change Avatar</button>
          </div>
          <!-- Form -->
          <div class="flex-1 grid grid-cols-1 md:grid-cols-2 gap-5">
            <div class="space-y-1.5">
              <label class="text-xs font-semibold text-text-secondary"
                >Full Name</label
              >
              <input
                type="text"
                class="input text-sm"
                value="Alexander Mitchell"
              />
            </div>
            <div class="space-y-1.5">
              <label class="text-xs font-semibold text-text-secondary"
                >Email Address</label
              >
              <input
                type="email"
                class="input text-sm"
                value="alexander.m@nexusproperty.com"
              />
            </div>
            <div class="space-y-1.5">
              <label class="text-xs font-semibold text-text-secondary"
                >Role / Title</label
              >
              <input
                type="text"
                class="input text-sm"
                value="Building Manager"
                disabled
              />
            </div>
            <div class="space-y-1.5">
              <label class="text-xs font-semibold text-text-secondary"
                >Phone Number</label
              >
              <input
                type="tel"
                class="input text-sm"
                value="+1 (555) 123-4567"
              />
            </div>
          </div>
        </div>
        <div class="mt-6 pt-6 border-t border-border">
          <h3 class="text-sm font-semibold text-text-primary mb-4">
            Password & Security
          </h3>
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-text-primary">
                Change Password
              </p>
              <p class="text-xs text-text-muted mt-0.5">
                Last changed 3 months ago
              </p>
            </div>
            <button class="btn btn-secondary btn-sm">Update Password</button>
          </div>
        </div>
      </DashCard>

      <!-- General Settings -->
      <DashCard
        v-if="activeTab === 'general'"
        title="General Settings"
        subtitle="Branding and core operations information"
      >
        <div class="grid grid-cols-1 md:grid-cols-2 gap-5 mt-4">
          <div class="space-y-1.5">
            <label class="text-xs font-semibold text-text-secondary"
              >Platform Name</label
            >
            <input type="text" class="input text-sm" value="NexusProperty OS" />
          </div>
          <div class="space-y-1.5">
            <label class="text-xs font-semibold text-text-secondary"
              >Company Name</label
            >
            <input
              type="text"
              class="input text-sm"
              value="Nexus Group Holdings Ltd."
            />
          </div>
          <div class="space-y-1.5">
            <label class="text-xs font-semibold text-text-secondary"
              >Operations Currency</label
            >
            <select class="select text-sm w-full">
              <option value="USD">USD ($) - US Dollar</option>
              <option value="EUR">EUR (€) - Euro</option>
              <option value="GBP">GBP (£) - British Pound</option>
            </select>
          </div>
          <div class="space-y-1.5">
            <label class="text-xs font-semibold text-text-secondary"
              >System Locale</label
            >
            <select class="select text-sm w-full">
              <option value="en-US">English (United States)</option>
              <option value="id-ID">Bahasa Indonesia</option>
            </select>
          </div>
        </div>
      </DashCard>

      <!-- Notifications Settings -->
      <DashCard
        v-if="activeTab === 'notifications'"
        title="Push Notifications"
        subtitle="Configure which alerts you receive in the dashboard"
      >
        <div class="space-y-4 mt-4">
          <div
            class="flex items-center justify-between p-3 border border-border rounded-lg bg-bg-card-secondary/50"
          >
            <div>
              <p class="text-sm font-medium text-text-primary">
                Maintenance Alerts
              </p>
              <p class="text-xs text-text-muted mt-0.5">
                Receive notifications for new work orders and maintenance
                requests.
              </p>
            </div>
            <label class="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" value="" class="sr-only peer" checked />
              <div
                class="w-9 h-5 bg-border rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-accent"
              ></div>
            </label>
          </div>

          <div
            class="flex items-center justify-between p-3 border border-border rounded-lg bg-bg-card-secondary/50"
          >
            <div>
              <p class="text-sm font-medium text-text-primary">
                Payment & Billing
              </p>
              <p class="text-xs text-text-muted mt-0.5">
                Alerts when invoices are paid or overdue.
              </p>
            </div>
            <label class="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" value="" class="sr-only peer" checked />
              <div
                class="w-9 h-5 bg-border rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-accent"
              ></div>
            </label>
          </div>

          <div
            class="flex items-center justify-between p-3 border border-border rounded-lg bg-bg-card-secondary/50"
          >
            <div>
              <p class="text-sm font-medium text-text-primary">
                Security & Access
              </p>
              <p class="text-xs text-text-muted mt-0.5">
                Real-time alerts for unauthorized access or security breaches.
              </p>
            </div>
            <label class="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" value="" class="sr-only peer" checked />
              <div
                class="w-9 h-5 bg-border rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-accent"
              ></div>
            </label>
          </div>
        </div>
      </DashCard>

      <!-- Email Settings -->
      <DashCard
        v-if="activeTab === 'email'"
        title="Email Preferences"
        subtitle="Manage your email subscription and reports"
      >
        <div class="space-y-4 mt-4">
          <div
            class="flex items-center justify-between p-3 border border-border rounded-lg bg-bg-card-secondary/50"
          >
            <div>
              <p class="text-sm font-medium text-text-primary">
                Weekly Performance Report
              </p>
              <p class="text-xs text-text-muted mt-0.5">
                A weekly summary of occupancy, revenue, and pending work orders.
              </p>
            </div>
            <label class="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" value="" class="sr-only peer" checked />
              <div
                class="w-9 h-5 bg-border rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-accent"
              ></div>
            </label>
          </div>

          <div
            class="flex items-center justify-between p-3 border border-border rounded-lg bg-bg-card-secondary/50"
          >
            <div>
              <p class="text-sm font-medium text-text-primary">
                Monthly Billing Invoice
              </p>
              <p class="text-xs text-text-muted mt-0.5">
                Receive a detailed monthly breakdown of all collected rents and
                expenses.
              </p>
            </div>
            <label class="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" value="" class="sr-only peer" checked />
              <div
                class="w-9 h-5 bg-border rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-accent"
              ></div>
            </label>
          </div>

          <div
            class="flex items-center justify-between p-3 border border-border rounded-lg bg-bg-card-secondary/50"
          >
            <div>
              <p class="text-sm font-medium text-text-primary">
                Marketing & Product Updates
              </p>
              <p class="text-xs text-text-muted mt-0.5">
                News about new features and upcoming webinars.
              </p>
            </div>
            <label class="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" value="" class="sr-only peer" />
              <div
                class="w-9 h-5 bg-border rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-accent"
              ></div>
            </label>
          </div>
        </div>
      </DashCard>

      <!-- IoT Control Thresholds -->
      <DashCard
        v-if="activeTab === 'iot'"
        title="IoT Threshold Settings"
        subtitle="Calibrate automatic warnings for building intelligence"
      >
        <div class="grid grid-cols-1 md:grid-cols-2 gap-5 mt-4">
          <div class="space-y-1.5">
            <label
              class="text-xs font-semibold text-text-secondary flex justify-between"
            >
              <span>Telemetry Polling Rate</span>
              <span class="text-accent">Every 5 Seconds</span>
            </label>
            <select class="select text-sm w-full">
              <option value="5">Fast (5s) - Performance Critical</option>
              <option value="30">Standard (30s) - Operational</option>
              <option value="300">Eco-mode (5m) - Efficiency</option>
            </select>
          </div>
          <div class="space-y-1.5">
            <label class="text-xs font-semibold text-text-secondary"
              >HVAC Temperature Upper Limit</label
            >
            <div class="flex gap-2 items-center">
              <input type="number" class="input text-sm" value="26" />
              <span class="text-text-secondary text-sm">°C</span>
            </div>
          </div>
          <div class="space-y-1.5">
            <label class="text-xs font-semibold text-text-secondary"
              >HVAC Temperature Lower Limit</label
            >
            <div class="flex gap-2 items-center">
              <input type="number" class="input text-sm" value="18" />
              <span class="text-text-secondary text-sm">°C</span>
            </div>
          </div>
          <div class="space-y-1.5">
            <label class="text-xs font-semibold text-text-secondary"
              >Alert Delay Trigger</label
            >
            <select class="select text-sm w-full">
              <option value="1">Immediate Alert</option>
              <option value="5">Delayed (5 min sustained anomaly)</option>
            </select>
          </div>
        </div>
      </DashCard>

      <!-- Integrations API -->
      <DashCard
        v-if="activeTab === 'integrations'"
        title="API Integrations"
        subtitle="Third-party payment, security, and notification configurations"
      >
        <div class="space-y-4 mt-4">
          <div
            class="p-4 bg-bg-card-secondary border border-border rounded-lg flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div class="flex items-center gap-3">
              <div
                class="px-3 py-1.5 rounded-full bg-blue-muted text-blue flex items-center justify-center font-bold text-xs"
              >
                Stripe
              </div>
              <div>
                <p class="text-xs font-bold text-text-primary">
                  Stripe Payments API Gateway
                </p>
                <p class="text-[10px] text-text-muted">
                  Enables automatic credit card and bank transfer collection.
                </p>
              </div>
            </div>
            <div class="flex items-center gap-2">
              <span class="badge badge-success text-[10px]">Connected</span>
              <button class="btn btn-secondary btn-sm">Configure</button>
            </div>
          </div>

          <div
            class="p-4 bg-bg-card-secondary border border-border rounded-lg flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div class="flex items-center gap-3">
              <div
                class="px-3 py-1.5 rounded-full bg-accent-muted text-accent flex items-center justify-center font-bold text-xs"
              >
                Twilio
              </div>
              <div>
                <p class="text-xs font-bold text-text-primary">
                  Twilio SMS & Voice Gateway
                </p>
                <p class="text-[10px] text-text-muted">
                  Power real-time text alerts and tenant broadcast
                  announcements.
                </p>
              </div>
            </div>
            <div class="flex items-center gap-2">
              <span class="badge badge-success text-[10px]">Connected</span>
              <button class="btn btn-secondary btn-sm">Configure</button>
            </div>
          </div>
        </div>
      </DashCard>

      <!-- Team Members and Roles -->
      <DashCard
        v-if="activeTab === 'users'"
        title="Admin Accounts & Permissions"
        subtitle="Control dashboard panel privileges"
      >
        <div class="divide-y divide-border/60">
          <div
            v-for="user in admins"
            :key="user.email"
            class="flex items-center justify-between py-3.5"
          >
            <div class="flex items-center gap-3">
              <div
                class="avatar w-8 h-8 text-[11px] bg-accent-muted text-accent"
              >
                {{ user.initials }}
              </div>
              <div>
                <p class="text-xs font-semibold text-text-primary">
                  {{ user.name }}
                </p>
                <p class="text-[10px] text-text-muted">{{ user.email }}</p>
              </div>
            </div>
            <div class="flex items-center gap-2">
              <span
                class="badge text-[10px]"
                :class="
                  user.role === 'Super Admin' ? 'badge-danger' : 'badge-blue'
                "
                >{{ user.role }}</span
              >
              <button class="btn-ghost btn-icon btn-sm">
                <Settings :size="13" />
              </button>
            </div>
          </div>
        </div>
      </DashCard>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref } from 'vue'
  import DashCard from '@/components/shared/DashCard.vue'
  import {
    Save,
    Sliders,
    Cpu,
    Key,
    Users,
    Settings,
    User,
    Bell,
    Mail,
  } from 'lucide-vue-next'

  const activeTab = ref('account')

  const tabs = [
    { id: 'account', name: 'Account', icon: User },
    { id: 'general', name: 'General', icon: Sliders },
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'email', name: 'Email', icon: Mail },
    { id: 'iot', name: 'IoT Calibrator', icon: Cpu },
    { id: 'integrations', name: 'Integrations', icon: Key },
    { id: 'users', name: 'Admin Team', icon: Users },
  ]

  const admins = [
    {
      name: 'Alexander Sterling',
      initials: 'AS',
      email: 'a.sterling@nexusproperty.com',
      role: 'Super Admin',
    },
    {
      name: 'Sarah Chen',
      initials: 'SC',
      email: 's.chen@nexusproperty.com',
      role: 'Property Administrator',
    },
    {
      name: 'David Kim',
      initials: 'DK',
      email: 'd.kim@nexusproperty.com',
      role: 'Operations Manager',
    },
  ]

  function saveSettings() {
    alert('Settings saved successfully!')
  }
</script>
