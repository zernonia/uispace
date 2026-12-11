<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import AppLauncher from '@registry/svelte/app-launcher.svelte'
  import { useLog } from '../../components/svelte/log'
  import { apps, actions } from '../items'

  const log = useLog()

</script>

<AppLauncher heading={'Your desktop'} subheading={'Open an app from the dock.'} apps={apps} actions={actions} onopen={(e) => log(`Opened ${e.id}`)} />
