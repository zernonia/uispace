<script setup lang="ts">
// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// The bottom of the sidebar, which stays put while the items scroll.
import { useSidebarContext } from './sidebar-context'

defineSlots<{ default?(props: {  }): unknown }>()

const {  } = useSidebarContext('Footer')
</script>

<template>
  <div data-slot="sidebar-foot">
    <slot>

    </slot>
  </div>
</template>
