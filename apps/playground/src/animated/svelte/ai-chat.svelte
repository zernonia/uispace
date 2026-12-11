<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import AiChat from '@registry/svelte/ai-chat.svelte'
  import { useLog } from '../../components/svelte/log'
  import { chatMessages, assistantReplies, sourceLinks } from '../items'

  const log = useLog()

</script>

<AiChat heading={'Ask the assistant'} subheading={'It answers from your docs and cites them.'} messages={chatMessages} replies={assistantReplies} sources={sourceLinks} onsend={(e) => log(`Sent: ${e.text}`)} />
