<script setup lang="ts">
// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// Collapses the sidebar to icons, and back.
import { useSidebarContext } from './sidebar-context'

const { controller, state } = useSidebarContext('Trigger')
</script>

<template>
  <button type="button" data-slot="sidebar-toggle" :aria-label="state.toggleLabel" :aria-expanded="state.collapsed ? 'false' : 'true'" @click="controller.toggle()"></button>
</template>
