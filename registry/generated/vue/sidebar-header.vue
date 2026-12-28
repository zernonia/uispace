<script setup lang="ts">
// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// The top row: your brand or the Switcher, and usually the Trigger.
import { useSidebarContext } from './sidebar-context'

defineSlots<{ default?(props: {  }): unknown }>()

const {  } = useSidebarContext('Header')
</script>

<template>
  <div data-slot="sidebar-head">
    <slot>

    </slot>
  </div>
</template>
