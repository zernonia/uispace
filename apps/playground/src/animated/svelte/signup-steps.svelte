<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import SignupSteps from '@registry/svelte/signup-steps.svelte'
  import { useLog } from '../../components/svelte/log'
  import { signupRoles, signupPlans } from '../items'

  const log = useLog()

</script>

<SignupSteps title={'Create your account'} roles={signupRoles} plans={signupPlans} oncomplete={(e) => log(`Welcome ${e.name}, ${e.role}, ${e.plan}`)} />
