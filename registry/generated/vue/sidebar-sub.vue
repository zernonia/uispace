<script setup lang="ts">
// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// An item with pages under it, which unfold or slide in: `value` names it, `label` and `icon` show on its row.
import { useSidebarContext } from './sidebar-context'

const props = defineProps<{ value: string; label: string; icon?: string; tint?: string }>()
defineSlots<{ default?(props: {  }): unknown }>()

const { controller, state } = useSidebarContext('Sub')
</script>

<template>
  <li data-slot="sidebar-item" :data-value="props.value" :data-open="state.openIds.includes(props.value) ? '' : undefined">
    <button type="button" data-slot="sidebar-link" :aria-expanded="state.openIds.includes(props.value) ? 'true' : 'false'" @click="controller.expand(props.value)">
      <span data-slot="sidebar-icon" aria-hidden="true" :data-tint="(props.tint ?? '') ? '' : undefined" :style="{ '--sidebar-tint': (props.tint ?? '') || 'transparent' }">
        <template v-if="controller.icon((props.icon ?? '')).path">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="controller.icon((props.icon ?? '')).path"></path></svg>
        </template>
        <template v-else>
          <template v-if="controller.icon((props.icon ?? '')).src">
            <img alt="" :src="controller.icon((props.icon ?? '')).src" />
          </template>
          <template v-else>
            {{ controller.icon((props.icon ?? '')).text }}
          </template>
        </template>
      </span>
      <span data-slot="sidebar-text">{{ props.label }}</span>
      <span data-slot="sidebar-caret" aria-hidden="true"></span>
    </button>
    <div data-slot="sidebar-sub" :inert="!(state.openIds.includes(props.value))">
      <button type="button" data-slot="sidebar-back" @click="controller.expand(props.value)">{{ props.label }}</button>
      <ul>
        <slot>

        </slot>
      </ul>
    </div>
  </li>
</template>
