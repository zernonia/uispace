<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import PromptInput from '@registry/svelte/prompt-input.svelte'
  import { useLog } from '../../components/svelte/log'
  import { promptModels } from '../items'

  const log = useLog()
  let loading = $state(false)
</script>

<div data-slot="stack">
  <PromptInput models={promptModels} loading={loading} placeholder={'Describe the change you want…'} model={'haiku'} onsend={(e) => log(`Sent “${e.text}” to ${e.model}`)} onstop={(e) => log('Stopped')} />
  <div data-slot="controls"><button type="button" onclick={() => (loading = !loading)}>Toggle streaming</button></div>
</div>
