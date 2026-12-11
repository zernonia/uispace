<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import AiResearch from '@registry/vue/ai-research.vue'
import { useLog } from '../../components/vue/log'
import { thought, researchAnswer, sourceLinks, promptModels } from '../items'

const log = useLog()

</script>

<template>
  <AiResearch :heading="'Research'" :subheading="'Ask anything about building components.'" :thought="thought" :answer="researchAnswer" :sources="sourceLinks" :models="promptModels" @ask="(e) => log(`Asked: ${e.text}`)" />
</template>
