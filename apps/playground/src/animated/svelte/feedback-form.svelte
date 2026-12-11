<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import FeedbackForm from '@registry/svelte/feedback-form.svelte'
  import { useLog } from '../../components/svelte/log'
  import { feedbackTopics } from '../items'

  const log = useLog()

</script>

<FeedbackForm heading={'How are we doing?'} subheading={'Thirty seconds, tops.'} topics={feedbackTopics} onsend={(e) => log(`Mood ${e.mood}, ${e.topics.length} topics`)} />
