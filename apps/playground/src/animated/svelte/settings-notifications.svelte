<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import SettingsNotifications from '@registry/svelte/settings-notifications.svelte'
  import { useLog } from '../../components/svelte/log'
  import { notifyEvents, notifyValue } from '../items'

  const log = useLog()

</script>

<SettingsNotifications events={notifyEvents} value={notifyValue} onchange={(e) => log(`${Object.values(e.value).flat().length} on${e.paused ? ", paused" : ""}`)} />
