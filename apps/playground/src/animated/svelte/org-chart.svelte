<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import OrgChart from '@registry/svelte/org-chart.svelte'
  import { useLog } from '../../components/svelte/log'
  import { ferryCrew } from '../items'

  const log = useLog()
  let who = $state('noor')
</script>

<div data-slot="stack">
  <OrgChart people={ferryCrew} picked={who} label={'Halden Ferries'} onpick={(e) => { who = e.person.id; log(`${e.person.name}, ${e.person.role}`) }} />
  <div data-slot="controls"><button type="button" onclick={() => (who = 'cook')}>Find the cook</button><button type="button" onclick={() => (who = 'capt')}>Find the captain</button></div>
</div>
