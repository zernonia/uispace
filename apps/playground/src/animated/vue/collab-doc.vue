<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import CollabDoc from '@registry/vue/collab-doc.vue'
import { useLog } from '../../components/vue/log'
import { boardPeople, reactions, thread, docBody } from '../items'

const log = useLog()

</script>

<template>
  <CollabDoc :heading="'Write together'" :subheading="'Click the title to rename it.'" :title="'Launch plan: uispace 1.0'" :editors="boardPeople" :reactions="reactions" :comments="thread" :body="docBody" @rename="(e) => log(`Renamed to ${e.title}`)" />
</template>
