<script setup lang="ts">
// Generated from registry/context-menu/context-menu.spec.mjs: edit the spec, then run `pnpm generate`.
// One choice. `value` is what `select` reports; `disabled` skips it, `danger` colours it.
import { useContextMenuContext } from './context-menu-context'

const props = withDefaults(defineProps<{ value: string; disabled?: boolean; danger?: boolean }>(), { disabled: undefined, danger: undefined })
defineSlots<{ default?(props: {  }): unknown }>()

const { controller, state } = useContextMenuContext('Item')
</script>

<template>
  <button type="button" role="menuitem" tabindex="-1" data-slot="context-menu-item" :data-value="props.value" :data-highlighted="state.highlight === props.value ? '' : undefined" :data-danger="props.danger ? '' : undefined" :disabled="props.disabled" @click="controller.select(props.value)" @pointerenter="controller.hover(props.value)">
    <slot>

    </slot>
  </button>
</template>
