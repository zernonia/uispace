<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ApiKey from '@registry/svelte/api-key.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<ApiKey value={'sk_test_4eC39HqLyjWDarjtT1zdp7dc'} name={'Test key'} created={'Created today · never used'} keyPrefix={'sk_test_'} onrotate={(e) => log('Rolled a new key')} oncopy={(e) => log('Copied the key')} />
