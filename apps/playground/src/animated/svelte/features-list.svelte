<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import FeaturesList from '@registry/svelte/features-list.svelte'
  import { useLog } from '../../components/svelte/log'
  import { listFeatures } from '../items'

  const log = useLog()

</script>

<FeaturesList heading={'Everything a component needs, nothing it doesn’t'} subheading={'Behaviour lives in one core; each framework gets a thin adapter that only mounts and updates.'} eyebrow={'Under the hood'} items={listFeatures} button={'Read the architecture'} onaction={(e) => log('Architecture')} />
