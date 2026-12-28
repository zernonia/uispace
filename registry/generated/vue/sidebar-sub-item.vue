<script setup lang="ts">
// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// A page inside a Sub. Its children are the label.
import { useSidebarContext } from './sidebar-context'

const props = defineProps<{ value: string; href?: string }>()
defineSlots<{ default?(props: {  }): unknown }>()

const { controller, state } = useSidebarContext('SubItem')
</script>

<template>
  <li>
    <template v-if="props.href">
      <a data-slot="sidebar-sublink" :href="props.href" :aria-current="state.value === props.value ? 'page' : undefined" @click="controller.select(props.value)">
        <span data-slot="sidebar-text">
          <slot>

          </slot>
        </span>
      </a>
    </template>
    <template v-else>
      <button type="button" data-slot="sidebar-sublink" :aria-current="state.value === props.value ? 'page' : undefined" @click="controller.select(props.value)">
        <span data-slot="sidebar-text">
          <slot>

          </slot>
        </span>
      </button>
    </template>
  </li>
</template>
