<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import SettingsList from '@registry/svelte/settings-list.svelte'
  import { useLog } from '../../components/svelte/log'
  import { settings } from '../items'

  const log = useLog()

</script>

<SettingsList groups={settings.slice(0, 1)} onchange={(e) => log(`${e.id} → ${e.value}`)} />
