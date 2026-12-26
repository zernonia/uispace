<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import RichText from '@registry/svelte/rich-text.svelte'
  import { useLog } from '../../components/svelte/log'
  import { boatNote } from '../items'

  const log = useLog()
  let note = $state(boatNote)
</script>

<div data-slot="stack">
  <RichText value={note} label={'Note to passengers'} toolbar={false} onvaluechange={(e) => { note = e.value; log(`${e.words} words`) }} />
  <div data-slot="controls"><button type="button" onclick={() => (note = '')}>Empty page</button><button type="button" onclick={() => (note = boatNote)}>The note</button></div>
</div>
