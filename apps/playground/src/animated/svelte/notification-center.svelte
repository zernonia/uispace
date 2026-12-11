<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import NotificationCenter from '@registry/svelte/notification-center.svelte'
  import { useLog } from '../../components/svelte/log'
  import { notices, settings } from '../items'

  const log = useLog()

</script>

<NotificationCenter heading={'Inbox'} subheading={'What happened while you were away.'} items={notices} groups={settings} onopen={(e) => log(`Opened ${e.id}`)} />
