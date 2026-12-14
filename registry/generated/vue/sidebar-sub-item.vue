<script setup lang="ts">
// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// A page inside a Sub. Its children are the label.
import { useSidebarContext } from './sidebar-context'

const props = defineProps<{ value: string }>()
defineSlots<{ default?(props: {  }): unknown }>()

const { controller, state } = useSidebarContext('SubItem')
</script>

<template>
  <li>
    <button type="button" data-slot="sidebar-sublink" :aria-current="state.value === props.value ? 'page' : undefined" @click="controller.select(props.value)">
      <slot>

      </slot>
    </button>
  </li>
</template>
