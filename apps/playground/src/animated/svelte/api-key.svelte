<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ApiKey from '@registry/svelte/api-key.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<ApiKey value={'sk_live_51Hq8Xk2mVZr7TbN4cWp9eLdQ'} name={'Production key'} created={'Created 12 Mar 2026 · used 2 minutes ago'} onrotate={(e) => log('Rolled a new key')} oncopy={(e) => log('Copied the key')} />
