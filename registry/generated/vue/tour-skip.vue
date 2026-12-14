<script setup lang="ts">
// Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
// Ends the tour early (`finish` reports it not completed).
import { useTourContext } from './tour-context'

defineSlots<{ default?(props: {  }): unknown }>()

const { controller } = useTourContext('Skip')
</script>

<template>
  <button type="button" data-slot="tour-skip" @click="controller.close()">
    <slot>
      Skip
    </slot>
  </button>
</template>
