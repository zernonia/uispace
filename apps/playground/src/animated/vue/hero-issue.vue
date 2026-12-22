<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import HeroIssue from '@registry/vue/hero-issue.vue'
import { useLog } from '../../components/vue/log'
import { issuePages } from '../items'

const log = useLog()

</script>

<template>
  <HeroIssue :heading="'Cities, told by the people awake in them'" :subheading="'A printed quarterly of long stories and photographs. Pull a page and look inside.'" :primary="'Subscribe'" :note="'Four issues a year. No adverts.'" :masthead="'Inkwell'" :issue="'Issue 24: Night shifts'" :pages="issuePages" @action="(e) => log(`Clicked ${e.action}`)" @turn="(e) => log(`Page ${e.page}`)" />
</template>
