<script setup lang="ts">
// Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
// The row for Skip, Back and Next at the foot of the card.
import { useTourContext } from './tour-context'

defineSlots<{ default?(props: {  }): unknown }>()

const {  } = useTourContext('Actions')
</script>

<template>
  <div data-slot="tour-actions">
    <slot>

    </slot>
  </div>
</template>
