<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import DocsNavigator from '@registry/vue/docs-navigator.vue'
import { useLog } from '../../components/vue/log'
import { docGroups, docPages } from '../items'

const log = useLog()

</script>

<template>
  <DocsNavigator :heading="'Documentation'" :subheading="''" :groups="docGroups" :pages="docPages" @navigate="(e) => log(`Page ${e.id}`)" />
</template>
