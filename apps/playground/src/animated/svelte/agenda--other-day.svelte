<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Agenda from '@registry/svelte/agenda.svelte'
  import { useLog } from '../../components/svelte/log'
  import { agendaEvents, agendaFriday } from '../items'

  const log = useLog()

</script>

<Agenda events={agendaFriday} day={'Friday, 13 March'} from={8} to={17} onselect={(e) => log(`Selected ${e.id}`)} />
