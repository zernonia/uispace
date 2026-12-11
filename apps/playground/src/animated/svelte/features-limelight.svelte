<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import FeaturesLimelight from '@registry/svelte/features-limelight.svelte'
  import { useLog } from '../../components/svelte/log'
  import { limelightFeatures } from '../items'

  const log = useLog()

</script>

<FeaturesLimelight heading={'Everything in one place'} subheading={'Pick a part of the app.'} features={limelightFeatures} onchange={(e) => log(`Feature ${e.id}`)} />
