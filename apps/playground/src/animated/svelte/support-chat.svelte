<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import SupportChat from '@registry/svelte/support-chat.svelte'
  import { useLog } from '../../components/svelte/log'
  import { supportMessages, incidentResponders, supportQuick, supportAnswers } from '../items'

  const log = useLog()

</script>

<SupportChat heading={'We’re here to help'} subheading={'Ask anything.'} messages={supportMessages} agents={incidentResponders} quick={supportQuick} answers={supportAnswers} onsend={(e) => log(`Sent: ${e.text}`)} />
