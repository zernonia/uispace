<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Chat from '@registry/svelte/chat.svelte'
  import { useLog } from '../../components/svelte/log'
  import { chatMessages, addReply, sayIn } from '../items'

  const log = useLog()
  let messages = $state(chatMessages)
  let typing = $state(false)
</script>

<div data-slot="stack">
  <Chat messages={messages} typing={typing} onsend={(e) => { messages = sayIn(messages, e.text); log(`You sent “${e.text}”`) }} />
  <div data-slot="controls"><button type="button" onclick={() => (messages = addReply(messages))}>New message</button><button type="button" onclick={() => (typing = !typing)}>Typing</button></div>
</div>
