<script setup lang="ts">
// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// The navigation; the pill glides to the current page inside it.
import { useSidebarContext } from './sidebar-context'

defineSlots<{ default?(props: {  }): unknown }>()

const {  } = useSidebarContext('Nav')
</script>

<template>
  <nav data-slot="sidebar-nav" aria-label="Main">
    <span data-slot="sidebar-pill" aria-hidden="true"></span>
    <slot>

    </slot>
  </nav>
</template>
