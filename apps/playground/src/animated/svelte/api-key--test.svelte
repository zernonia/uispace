<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ApiKey from '@registry/svelte/api-key.svelte'
  import { useLog } from '../../components/svelte/log'
  import { keyFromServer } from '../items'

  const log = useLog()
  let key = $state('sk_test_4eC39HqLyjWDarjtT1zdp7dc')
</script>

<ApiKey value={key} name={'Test key'} created={'Created today · never used'} keyPrefix={'sk_test_'} onrotate={(e) => { key = keyFromServer(e.previous); log('Rolled a new key') }} oncopy={(e) => log('Copied the key')} />
