<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import EventTicket from '@registry/svelte/event-ticket.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<EventTicket event={'Night Bloom · Live'} date={'Fri 4 Dec · 21:00'} venue={'Coliseu, Porto'} seat={'Floor · GA'} holder={'Kofi Mensah'} code={'NB-GA-2231'} hue={25} ontear={(e) => log(`Tore ${e.code}`)} />
