<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import MiniCalendar from '@registry/svelte/mini-calendar.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<MiniCalendar value={'2026-12-24'} onvaluechange={(e) => log(`Picked ${e.value}`)} />
