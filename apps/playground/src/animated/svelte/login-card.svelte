<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import LoginCard from '@registry/svelte/login-card.svelte'
  import { useLog } from '../../components/svelte/log'
  import { loginProviders } from '../items'

  const log = useLog()

</script>

<LoginCard providers={loginProviders} onlogin={(e) => log(`Signing in ${e.email}`)} onprovider={(e) => log(`Continue with ${e.provider}`)} />
