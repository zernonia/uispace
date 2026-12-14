<script setup lang="ts">
// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// A page: `value` names it, `icon` shows when collapsed, `badge` counts. Its children are the label.
import { useSidebarContext } from './sidebar-context'

const props = defineProps<{ value: string; icon?: string; badge?: string }>()
defineSlots<{ default?(props: {  }): unknown }>()

const { controller, state } = useSidebarContext('Item')
</script>

<template>
  <li data-slot="sidebar-item">
    <button type="button" data-slot="sidebar-link" :aria-current="state.value === props.value ? 'page' : undefined" :data-active="state.value === props.value ? '' : undefined" @click="controller.select(props.value)">
      <span data-slot="sidebar-icon" aria-hidden="true">{{ props.icon ?? '' }}</span>
      <span data-slot="sidebar-text">
        <slot>

        </slot>
      </span>
      <span v-if="props.badge" data-slot="sidebar-badge">{{ props.badge ?? '' }}</span>
    </button>
  </li>
</template>
