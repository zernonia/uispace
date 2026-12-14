<script setup lang="ts">
// Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
// A button that starts the tour, shown while it isn’t running. Its children are its label.
import { useTourContext } from './tour-context'

defineSlots<{ default?(props: {  }): unknown }>()

const { controller, state } = useTourContext('Start')
</script>

<template>
  <button v-if="!state.open" type="button" data-slot="tour-start" @click="controller.start()">
    <slot>
      Take the tour
    </slot>
  </button>
</template>
