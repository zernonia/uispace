<script setup lang="ts">
// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// Shown when the search finds nothing. Goes in the Nav.
import { useSidebarContext } from './sidebar-context'

defineSlots<{ default?(props: {  }): unknown }>()

const {  } = useSidebarContext('Empty')
</script>

<template>
  <p data-slot="sidebar-empty" role="status">
    <slot>
      Nothing found
    </slot>
  </p>
</template>
