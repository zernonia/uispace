<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import HeroTerminal from '@registry/vue/hero-terminal.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <HeroTerminal :badge="'v1.0 is out'" :title="'Motion-first components for every framework'" :subtitle="'One install, six frameworks. Springs, gestures and physics that feel the same everywhere.'" :command="'npx uispace add pricing-toggle'" :output="'Ready. Import the component and press save.'" @copy="(e) => log(`Copied ${e.command}`)" @start="(e) => log('Get started')" />
</template>
