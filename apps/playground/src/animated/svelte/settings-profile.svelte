<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import SettingsProfile from '@registry/svelte/settings-profile.svelte'
  import { useLog } from '../../components/svelte/log'
  import { profile } from '../items'

  const log = useLog()

</script>

<SettingsProfile profile={profile} onsave={(e) => log(`Saved ${e.name}`)} />
