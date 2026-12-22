<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import HeroAnswer from '@registry/vue/hero-answer.vue'
import { useLog } from '../../components/vue/log'
import { answerQuestions } from '../items'

const log = useLog()

</script>

<template>
  <HeroAnswer :heading="'Research that cites its sources'" :subheading="'Every sentence links to the line it came from. Point at a number and check.'" :primary="'Ask your own question'" :note="'Five reports a month, free.'" :questions="answerQuestions" @action="(e) => log(`Clicked ${e.action}`)" @source="(e) => log(`Source ${e.id}`)" />
</template>
