<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import VirtualList from '@registry/svelte/virtual-list.svelte'
  import { harbourLog } from '../items'

  let place = $state('')
</script>

<div data-slot="stack">
  <VirtualList items={harbourLog} show={place} label={'Harbour log, ten thousand entries'} />
  <div data-slot="controls"><button type="button" onclick={() => (place = 'log-0')}>First</button><button type="button" onclick={() => (place = 'log-4999')}>Entry 5,000</button><button type="button" onclick={() => (place = 'log-9999')}>Last</button></div>
</div>
