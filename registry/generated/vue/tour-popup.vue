<script setup lang="ts">
// Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
// The spotlight and the card that glide from step to step, while the tour runs. Its children are the card.
import { useTourContext } from './tour-context'

defineSlots<{ default?(props: {  }): unknown }>()

const { state } = useTourContext('Popup')
</script>

<template>
  <div v-if="state.open" data-slot="tour-layer">
    <div data-slot="tour-spotlight" aria-hidden="true"></div>
    <div role="dialog" aria-modal="false" tabindex="-1" data-slot="tour-card" :aria-label="state.step?.title ?? 'Tour'">
      <slot>

      </slot>
    </div>
  </div>
</template>
