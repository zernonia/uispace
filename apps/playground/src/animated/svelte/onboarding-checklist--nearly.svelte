<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import OnboardingChecklist from '@registry/svelte/onboarding-checklist.svelte'
  import { useLog } from '../../components/svelte/log'
  import { onboarding, onboardingNearly } from '../items'

  const log = useLog()

</script>

<OnboardingChecklist tasks={onboardingNearly} heading={'Set up your workspace'} oncomplete={(e) => log(`Completed ${e.id}`)} />
