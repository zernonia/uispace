<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import EventsList from '@registry/svelte/events-list.svelte'
  import { useLog } from '../../components/svelte/log'
  import { upcomingEvents } from '../items'

  const log = useLog()

</script>

<EventsList heading={'Come and say hello'} subheading={'Workshops, office hours and meetups, online and in a city near you.'} events={upcomingEvents} onrsvp={(e) => log(`${e.going ? "Going to" : "Not going to"} ${e.id}`)} />
