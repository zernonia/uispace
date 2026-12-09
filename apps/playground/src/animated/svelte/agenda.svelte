<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Agenda from '@registry/svelte/agenda.svelte'
  import { useLog } from '../../components/svelte/log'
  import { agendaEvents } from '../items'

  const log = useLog()

</script>

<Agenda events={agendaEvents} day={'Thursday, 12 March'} from={8} to={17} now={'11:20'} onselect={(e) => log(`Selected ${e.id}`)} />
