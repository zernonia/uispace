<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { TourStart, TourPopup, TourTitle, TourDescription, TourActions, TourCount, TourSkip, TourBack, TourNext, TourRoot } from '@registry/vue/tour-parts'
import { useLog } from '../../components/vue/log'
import { tourSteps } from '../items'

const log = useLog()
</script>

<template>
  <TourRoot :steps="tourSteps" @finish="(e) => log(e.completed ? 'Tour finished' : 'Tour skipped')">
    <div class="tour-demo"><span class="tour-demo-logo">◆</span><span class="tour-demo-search">Search…</span><button class="tour-demo-new" type="button">+ New</button><span class="tour-demo-avatar" data-who="ada"></span><span class="tour-demo-grid"><i></i><i></i><i></i></span></div>
    <TourStart>Show me around</TourStart>
    <TourPopup>
      <TourTitle />
      <TourDescription />
      <TourActions>
        <TourCount />
        <TourSkip />
        <TourBack />
        <TourNext>Continue</TourNext>
      </TourActions>
    </TourPopup>
  </TourRoot>
</template>
