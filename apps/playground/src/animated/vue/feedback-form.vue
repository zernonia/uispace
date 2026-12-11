<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import FeedbackForm from '@registry/vue/feedback-form.vue'
import { useLog } from '../../components/vue/log'
import { feedbackTopics } from '../items'

const log = useLog()

</script>

<template>
  <FeedbackForm :heading="'How are we doing?'" :subheading="'Thirty seconds, tops.'" :topics="feedbackTopics" @send="(e) => log(`Mood ${e.mood}, ${e.topics.length} topics`)" />
</template>
