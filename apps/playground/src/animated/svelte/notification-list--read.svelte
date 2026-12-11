<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import NotificationList from '@registry/svelte/notification-list.svelte'
  import { useLog } from '../../components/svelte/log'
  import { notices, noticesRead } from '../items'

  const log = useLog()

</script>

<NotificationList items={noticesRead} onopen={(e) => log(`Opened ${e.id}`)} ondismiss={(e) => log(`Dismissed ${e.id}`)} />
