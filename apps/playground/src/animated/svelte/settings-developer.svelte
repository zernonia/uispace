<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import SettingsDeveloper from '@registry/svelte/settings-developer.svelte'
  import { useLog } from '../../components/svelte/log'
  import { usage, keyFromServer } from '../items'

  const log = useLog()
  let key = $state('uv_live_8f2c1a9e4b7d3f60')
</script>

<SettingsDeveloper heading={'Developers'} subheading={'Keys, limits and a request to start from.'} apiKey={key} usage={usage} onrotate={(e) => { key = keyFromServer(e.previous); log('Rotated the key') }} />
