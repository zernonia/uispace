<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import SettingsSecurity from '@registry/svelte/settings-security.svelte'
  import { useLog } from '../../components/svelte/log'
  import { securityGroups } from '../items'

  const log = useLog()

</script>

<SettingsSecurity heading={'Security'} subheading={'Keep the account yours.'} groups={securityGroups} onsave={(e) => log(`Saved (score ${e.score})`)} />
