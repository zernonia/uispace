<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import OnboardingSetup from '@registry/svelte/onboarding-setup.svelte'
  import { useLog } from '../../components/svelte/log'
  import { onboarding } from '../items'

  const log = useLog()

</script>

<OnboardingSetup heading={'Welcome aboard'} subheading={'A few steps and you are set.'} tasks={onboarding} oncomplete={(e) => log(`${e.done} of ${e.total}`)} />
