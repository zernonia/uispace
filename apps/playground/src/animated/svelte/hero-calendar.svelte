<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import HeroCalendar from '@registry/svelte/hero-calendar.svelte'
  import { useLog } from '../../components/svelte/log'
  import { weekEvents, weekInvites } from '../items'

  const log = useLog()

</script>

<HeroCalendar heading={'A calendar that protects your time'} subheading={'Mark the hours you need to think. Meetings go around them, and everyone hears why.'} button={'Get notified'} note={'One email, the minute it’s live.'} days={['Mon', 'Tue', 'Wed', 'Thu', 'Fri']} events={weekEvents} invites={weekInvites} invite={'Send it a meeting'} hint={'Drag a meeting onto a focus block.'} moved={'{title} moved to {when}. {who} knows why.'} onsubscribe={(e) => log(`Subscribed ${e.email}`)} onmove={(e) => log(`Moved ${e.id}`)} />
