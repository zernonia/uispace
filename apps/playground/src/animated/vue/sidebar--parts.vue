<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { SidebarHeader, SidebarTrigger, SidebarNav, SidebarGroup, SidebarItem, SidebarSub, SidebarSubItem, SidebarRoot } from '@registry/vue/sidebar-parts'
import { useLog } from '../../components/vue/log'
import { sidebarGroups } from '../items'

const log = useLog()
</script>

<template>
  <SidebarRoot :value="'inbox'" @value-change="(e) => log(`Opened ${e.value}`)">
    <SidebarHeader>
      <span class="sidebar-parts-brand">
        Acme
      </span>
      <SidebarTrigger />
    </SidebarHeader>
    <SidebarNav>
      <SidebarGroup label="Workspace">
        <SidebarItem value="inbox" icon="📬" badge="4">Inbox</SidebarItem>
        <SidebarItem value="calendar" icon="📅">Calendar</SidebarItem>
        <SidebarSub value="projects" label="Projects" icon="🗂️">
          <SidebarSubItem value="roadmap">Roadmap</SidebarSubItem>
          <SidebarSubItem value="launch">Launch</SidebarSubItem>
        </SidebarSub>
      </SidebarGroup>
      <SidebarGroup label="Account">
        <SidebarItem value="settings" icon="⚙️">Settings</SidebarItem>
      </SidebarGroup>
    </SidebarNav>
  </SidebarRoot>
</template>
