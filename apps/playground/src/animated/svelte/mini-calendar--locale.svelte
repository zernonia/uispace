<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import MiniCalendar from '@registry/svelte/mini-calendar.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<MiniCalendar locale={'ja'} onvaluechange={(e) => log(`Picked ${e.value}`)} />
