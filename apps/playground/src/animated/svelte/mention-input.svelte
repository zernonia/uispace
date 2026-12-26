<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import MentionInput from '@registry/svelte/mention-input.svelte'
  import { useLog } from '../../components/svelte/log'
  import { mentionTriggers, mentionDraft } from '../items'

  const log = useLog()

</script>

<MentionInput triggers={mentionTriggers} value={mentionDraft} placeholder={'Write an update… @ for people, / for actions'} label={'Update'} onvaluechange={(e) => log(`${e.mentions.length} mentioned: ${e.mentions.map((m) => m.label).join(", ")}`)} />
