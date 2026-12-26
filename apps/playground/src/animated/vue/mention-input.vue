<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import MentionInput from '@registry/vue/mention-input.vue'
import { useLog } from '../../components/vue/log'
import { mentionTriggers, mentionDraft } from '../items'

const log = useLog()

</script>

<template>
  <MentionInput :triggers="mentionTriggers" :value="mentionDraft" :placeholder="'Write an update… @ for people, / for actions'" :label="'Update'" @value-change="(e) => log(`${e.mentions.length} mentioned: ${e.mentions.map((m) => m.label).join(', ')}`)" />
</template>
