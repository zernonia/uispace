<script setup lang="ts">
// Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
// The step’s text.
import { useTourContext } from './tour-context'

const { state } = useTourContext('Description')
</script>

<template>
  <p data-slot="tour-body">{{ state.step?.body ?? '' }}</p>
</template>
