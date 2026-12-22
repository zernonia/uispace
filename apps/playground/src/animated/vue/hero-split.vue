<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import HeroSplit from '@registry/vue/hero-split.vue'
import { useLog } from '../../components/vue/log'
import { heroPoints, splitPhoto } from '../items'

const log = useLog()

</script>

<template>
  <HeroSplit :title="'Ship the interface your product deserves'" :subtitle="'Copy a block, keep the motion. Every piece works in six frameworks.'" :points="heroPoints" :cta="'Start building'" :image="splitPhoto" :alt="'A bright studio with desks behind glass'" @action="(e) => log('Started')" />
</template>
