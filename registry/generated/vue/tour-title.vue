<script setup lang="ts">
// Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
// The step’s title.
import { useTourContext } from './tour-context'

const { state } = useTourContext('Title')
</script>

<template>
  <div data-slot="tour-title">{{ state.step?.title ?? '' }}</div>
</template>
