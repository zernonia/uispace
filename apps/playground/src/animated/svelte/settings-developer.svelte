<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import SettingsDeveloper from '@registry/svelte/settings-developer.svelte'
  import { useLog } from '../../components/svelte/log'
  import { usage } from '../items'

  const log = useLog()

</script>

<SettingsDeveloper heading={'Developers'} subheading={'Keys, limits and a request to start from.'} apiKey={'uv_live_8f2c1a9e4b7d3f60'} usage={usage} onrotate={(e) => log('Rotated the key')} />
