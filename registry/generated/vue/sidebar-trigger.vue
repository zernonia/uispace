<script setup lang="ts">
// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// Collapses the sidebar, and brings it back.
import { useSidebarContext } from './sidebar-context'

const { controller, state } = useSidebarContext('Trigger')
</script>

<template>
  <button type="button" data-slot="sidebar-toggle" :aria-label="state.toggleLabel" :data-tip="state.toggleLabel" :aria-expanded="state.expanded ? 'true' : 'false'" @click="controller.toggle()"></button>
</template>
