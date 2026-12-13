<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import StatusPage from '@registry/svelte/status-page.svelte'
  import { useLog } from '../../components/svelte/log'
  import { statusComponents, incidents } from '../items'

  const log = useLog()

</script>

<StatusPage brand={'uispace'} components={statusComponents} incidents={incidents} onsubscribe={(e) => log('Subscribed')} />
