<script setup lang="ts">
// Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
// On to the next step, or Done on the last. Its children replace the label.
import { useTourContext } from './tour-context'

defineSlots<{ default?(props: {  }): unknown }>()

const { controller, state } = useTourContext('Next')
</script>

<template>
  <button type="button" data-slot="tour-next" @click="controller.next()">
    <slot>
      {{ state.last ? 'Done' : 'Next' }}
    </slot>
  </button>
</template>
