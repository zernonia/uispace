<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import LimelightNav from '@registry/svelte/limelight-nav.svelte'
  import { useLog } from '../../components/svelte/log'
  import { limelightItems } from '../items'

  const log = useLog()

</script>

<LimelightNav items={limelightItems.slice(0, 3)} onvaluechange={(e) => log(`Went to ${e.value}`)} />
