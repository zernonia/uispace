<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import OnboardingWelcome from '@registry/svelte/onboarding-welcome.svelte'
  import { useLog } from '../../components/svelte/log'
  import { onboardRoles, onboardInterests } from '../items'

  const log = useLog()

</script>

<OnboardingWelcome product={'uiverse'} roles={onboardRoles} interests={onboardInterests} onfinish={(e) => log(`${e.role}: ${e.interests.join(", ")}`)} />
