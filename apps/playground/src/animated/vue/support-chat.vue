<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import SupportChat from '@registry/vue/support-chat.vue'
import { useLog } from '../../components/vue/log'
import { supportMessages, incidentResponders, supportQuick, supportAnswers } from '../items'

const log = useLog()

</script>

<template>
  <SupportChat :heading="'We’re here to help'" :subheading="'Ask anything.'" :messages="supportMessages" :agents="incidentResponders" :quick="supportQuick" :answers="supportAnswers" @send="(e) => log(`Sent: ${e.text}`)" />
</template>
