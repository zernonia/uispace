<script setup lang="ts">
// Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
// Back a step; hidden on the first. Its children are its label.
import { useTourContext } from './tour-context'

defineSlots<{ default?(props: {  }): unknown }>()

const { controller, state } = useTourContext('Back')
</script>

<template>
  <button v-if="!state.first" type="button" data-slot="tour-back" @click="controller.back()">
    <slot>
      Back
    </slot>
  </button>
</template>
