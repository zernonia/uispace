<script setup lang="ts">
// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// A labelled group of items. `collapsible` lets people fold it away by its label; `closed` starts it folded.
import { useSidebarContext } from './sidebar-context'

const props = withDefaults(defineProps<{ label?: string; collapsible?: boolean; closed?: boolean }>(), { collapsible: undefined, closed: undefined })
defineSlots<{ default?(props: {  }): unknown }>()

const { controller, state } = useSidebarContext('Group')
</script>

<template>
  <div data-slot="sidebar-group" :data-closed="(!state.query && (state.closed[props.label ?? ''] ?? !!props.closed)) ? '' : undefined">
    <template v-if="props.collapsible">
      <button type="button" data-slot="sidebar-label" :aria-expanded="(!state.query && (state.closed[props.label ?? ''] ?? !!props.closed)) ? 'false' : 'true'" @click="controller.fold(props.label ?? '', state.closed[props.label ?? ''] ?? !!props.closed)">
        {{ (props.label ?? '') }}
        <span data-slot="sidebar-caret" aria-hidden="true"></span>
      </button>
    </template>
    <template v-else>
      <p v-if="(props.label ?? '')" data-slot="sidebar-label">{{ (props.label ?? '') }}</p>
    </template>
    <div data-slot="sidebar-list" :inert="(!state.query && (state.closed[props.label ?? ''] ?? !!props.closed))">
      <ul>
        <slot>

        </slot>
      </ul>
    </div>
  </div>
</template>
