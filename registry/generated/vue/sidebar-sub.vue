<script setup lang="ts">
// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// An item that unfolds to SubItems: `value` names it, `label` and `icon` show on its row.
import { useSidebarContext } from './sidebar-context'

const props = defineProps<{ value: string; label: string; icon?: string }>()
defineSlots<{ default?(props: {  }): unknown }>()

const { controller, state } = useSidebarContext('Sub')
</script>

<template>
  <li data-slot="sidebar-item" :data-open="state.openIds.includes(props.value) ? '' : undefined">
    <button type="button" data-slot="sidebar-link" :title="props.label" :aria-expanded="state.openIds.includes(props.value) ? 'true' : 'false'" @click="controller.expand(props.value)">
      <span data-slot="sidebar-icon" aria-hidden="true">{{ props.icon ?? '' }}</span>
      <span data-slot="sidebar-text">{{ props.label }}</span>
      <span data-slot="sidebar-caret" aria-hidden="true"></span>
    </button>
    <div data-slot="sidebar-sub" :inert="!state.openIds.includes(props.value)">
      <ul>
        <slot>

        </slot>
      </ul>
    </div>
  </li>
</template>
