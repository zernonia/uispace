<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import CaseStudy from '@registry/vue/case-study.vue'
import { useLog } from '../../components/vue/log'
import { caseMetrics } from '../items'

const log = useLog()

</script>

<template>
  <CaseStudy :company="'Northwind'" :quote="'We rebuilt our onboarding with uispace in a sprint. The motion is what people mention first, and it shipped to our React app and our Vue admin from the same code.'" :author="'Ada Lovelace'" :byline="'Head of Product, Northwind'" :metrics="caseMetrics" :hue="160" @read="(e) => log('Read the story')" />
</template>
