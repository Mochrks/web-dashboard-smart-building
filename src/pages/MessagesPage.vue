<template>
  <div
    class="h-[calc(100vh-130px)] flex flex-col md:flex-row gap-4 animate-fade-in"
  >
    <!-- Chat Sidebar / Contacts -->
    <div
      class="w-full md:w-80 flex flex-col bg-bg-card border border-border rounded-xl overflow-hidden flex-shrink-0"
    >
      <div class="p-4 border-b border-border">
        <h2 class="text-sm font-semibold text-text-primary mb-3">
          Conversations
        </h2>
        <div class="relative">
          <Search
            :size="13"
            class="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
          />
          <input
            v-model="search"
            type="text"
            placeholder="Search messages..."
            class="input pl-8 py-1.5 text-xs"
          />
        </div>
      </div>
      <div class="flex-1 overflow-y-auto divide-y divide-border/60">
        <div
          v-for="contact in filteredContacts"
          :key="contact.id"
          class="flex items-center gap-3 p-3 cursor-pointer transition-colors"
          :class="[
            activeContactId === contact.id
              ? 'bg-bg-hover'
              : 'hover:bg-bg-hover/50',
          ]"
          @click="activeContactId = contact.id"
        >
          <div
            class="avatar w-8 h-8 text-[11px] relative"
            :class="contact.avatarBg"
          >
            {{ contact.initials }}
            <span
              v-if="contact.online"
              class="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-success border-2 border-bg-card"
            />
          </div>
          <div class="flex-1 min-w-0">
            <div class="flex justify-between items-baseline mb-0.5">
              <p class="text-xs font-semibold text-text-primary truncate">
                {{ contact.name }}
              </p>
              <span class="text-[10px] text-text-muted">{{
                contact.time
              }}</span>
            </div>
            <p class="text-[11px] text-text-secondary truncate pr-4">
              {{ contact.lastMsg }}
            </p>
          </div>
          <span
            v-if="contact.unread"
            class="w-2 h-2 rounded-full bg-accent flex-shrink-0"
          />
        </div>
      </div>
    </div>

    <!-- Active Chat Workspace -->
    <div
      class="flex-1 flex flex-col bg-bg-card border border-border rounded-xl overflow-hidden"
    >
      <!-- Chat Header -->
      <div class="p-4 border-b border-border flex items-center justify-between">
        <div class="flex items-center gap-3">
          <div class="avatar w-9 h-9 text-xs" :class="activeContact.avatarBg">
            {{ activeContact.initials }}
          </div>
          <div>
            <h3 class="text-xs font-bold text-text-primary">
              {{ activeContact.name }}
            </h3>
            <p class="text-[10px] text-text-muted">
              {{ activeContact.unit }} · {{ activeContact.property }}
            </p>
          </div>
        </div>
        <div class="flex items-center gap-1.5">
          <button class="btn-ghost btn-icon btn-sm">
            <Phone :size="14" />
          </button>
          <button class="btn-ghost btn-icon btn-sm">
            <Video :size="14" />
          </button>
          <button class="btn-ghost btn-icon btn-sm">
            <MoreVertical :size="14" />
          </button>
        </div>
      </div>

      <!-- Messages Stream -->
      <div class="flex-1 overflow-y-auto p-4 space-y-4">
        <div
          v-for="msg in activeContact.chatHistory"
          :key="msg.id"
          class="flex"
          :class="msg.sender === 'me' ? 'justify-end' : 'justify-start'"
        >
          <div
            class="max-w-[70%] p-3 rounded-xl text-xs leading-relaxed"
            :class="[
              msg.sender === 'me'
                ? 'bg-accent text-bg-primary font-medium rounded-tr-none'
                : 'bg-bg-card-secondary border border-border text-text-primary rounded-tl-none',
            ]"
          >
            <p>{{ msg.text }}</p>
            <span
              class="block text-[9px] mt-1 text-right"
              :class="
                msg.sender === 'me' ? 'text-bg-primary/75' : 'text-text-muted'
              "
              >{{ msg.time }}</span
            >
          </div>
        </div>
      </div>

      <!-- Chat Footer / Input -->
      <div class="p-3 border-t border-border bg-bg-card-secondary">
        <form @submit.prevent="sendMessage" class="flex gap-2 items-center">
          <button type="button" class="btn-ghost btn-icon btn-sm">
            <Paperclip :size="14" />
          </button>
          <input
            v-model="newMsg"
            type="text"
            placeholder="Type your message here..."
            class="input py-2 text-xs flex-1"
          />
          <button
            type="submit"
            class="btn btn-primary btn-sm rounded-lg px-3 py-2 flex items-center justify-center"
          >
            <Send :size="13" />
          </button>
        </form>
      </div>
    </div>

    <!-- Right Sidebar Detail (Desktop) -->
    <div
      class="hidden lg:flex w-64 bg-bg-card border border-border rounded-xl p-5 flex-col items-center flex-shrink-0"
    >
      <div
        class="avatar w-16 h-16 text-lg mb-3 shadow-md"
        :class="activeContact.avatarBg"
      >
        {{ activeContact.initials }}
      </div>
      <h3 class="text-sm font-bold text-text-primary text-center mb-0.5">
        {{ activeContact.name }}
      </h3>
      <p class="text-[11px] text-text-muted text-center mb-4">
        Tenant Since May 2024
      </p>

      <div class="w-full border-t border-border/80 my-2" />

      <div class="w-full space-y-3.5 mt-2">
        <div>
          <span
            class="text-[10px] uppercase text-text-muted font-bold block mb-1"
            >Rental Unit</span
          >
          <div class="flex items-center gap-2 text-xs">
            <Building :size="13" class="text-accent" />
            <span class="text-text-primary font-medium"
              >{{ activeContact.unit }}, {{ activeContact.property }}</span
            >
          </div>
        </div>
        <div>
          <span
            class="text-[10px] uppercase text-text-muted font-bold block mb-1"
            >Lease Term</span
          >
          <div class="flex items-center gap-2 text-xs">
            <Calendar :size="13" class="text-accent" />
            <span class="text-text-secondary">May 2024 - May 2026</span>
          </div>
        </div>
        <div>
          <span
            class="text-[10px] uppercase text-text-muted font-bold block mb-1"
            >Rent Status</span
          >
          <span class="badge badge-success text-[10px]">Paid</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref, computed } from 'vue'
  import {
    Search,
    Send,
    Paperclip,
    Phone,
    Video,
    MoreVertical,
    Building,
    Calendar,
  } from 'lucide-vue-next'

  const search = ref('')
  const activeContactId = ref(1)
  const newMsg = ref('')

  const contacts = ref([
    {
      id: 1,
      name: 'Sarah Chen',
      initials: 'SC',
      avatarBg: 'bg-blue-muted text-blue',
      unit: 'Unit 12B',
      property: 'Nexus Tower A',
      online: true,
      lastMsg: 'The living room AC is leaking water. Can someone check it?',
      time: '14:24',
      unread: true,
      chatHistory: [
        {
          id: 1,
          sender: 'them',
          text: 'Hello, I wanted to report that the living room AC is leaking a little bit of water.',
          time: '14:20',
        },
        {
          id: 2,
          sender: 'me',
          text: 'Hi Sarah, sorry to hear that. I will dispatch a maintenance team today.',
          time: '14:22',
        },
        {
          id: 3,
          sender: 'them',
          text: 'Perfect, thank you! I will be home after 4 PM to let them in.',
          time: '14:24',
        },
      ],
    },
    {
      id: 2,
      name: 'James Park',
      initials: 'JP',
      avatarBg: 'bg-success-muted text-success',
      online: false,
      unit: 'Suite 410',
      property: 'Metro Business Park',
      lastMsg:
        'Submitted the lease renewal form. Let me know if you need anything.',
      time: '12:02',
      unread: false,
      chatHistory: [
        {
          id: 1,
          sender: 'me',
          text: 'Hi James, just checking on your lease renewal form for Suite 410.',
          time: '11:45',
        },
        {
          id: 2,
          sender: 'them',
          text: 'Hi Alexander, I just submitted it online via the portal. Let me know if you need anything else.',
          time: '12:02',
        },
      ],
    },
    {
      id: 3,
      name: 'Maria Lopez',
      initials: 'ML',
      avatarBg: 'bg-accent-muted text-accent',
      online: true,
      unit: 'Unit 4A',
      property: 'Skyline Residences',
      lastMsg: 'Can I book the rooftop lounge for this Saturday?',
      time: 'Yesterday',
      unread: false,
      chatHistory: [
        {
          id: 1,
          sender: 'them',
          text: 'Hi, can I book the rooftop lounge for this Saturday evening?',
          time: 'Yesterday',
        },
      ],
    },
  ])

  const activeContact = computed(() => {
    return (
      contacts.value.find((c) => c.id === activeContactId.value) ||
      contacts.value[0]
    )
  })

  const filteredContacts = computed(() => {
    if (!search.value) return contacts.value
    const q = search.value.toLowerCase()
    return contacts.value.filter(
      (c) =>
        c.name.toLowerCase().includes(q) || c.lastMsg.toLowerCase().includes(q)
    )
  })

  function sendMessage() {
    if (!newMsg.value.trim()) return
    const active = contacts.value.find((c) => c.id === activeContactId.value)
    if (active) {
      const timeNow = new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      })
      active.chatHistory.push({
        id: Date.now(),
        sender: 'me',
        text: newMsg.value,
        time: timeNow,
      })
      active.lastMsg = newMsg.value
      active.time = timeNow
      active.unread = false
    }
    newMsg.value = ''
  }
</script>
