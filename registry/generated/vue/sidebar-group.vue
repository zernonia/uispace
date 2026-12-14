<script setup lang="ts">
// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// A labelled group of items.
import { useSidebarContext } from './sidebar-context'

const props = defineProps<{ label: string }>()
defineSlots<{ default?(props: {  }): unknown }>()

const {  } = useSidebarContext('Group')
</script>

<template>
  <div data-slot="sidebar-group">
    <p data-slot="sidebar-label">{{ props.label }}</p>
    <ul>
      <slot>

      </slot>
    </ul>
  </div>
</template>
