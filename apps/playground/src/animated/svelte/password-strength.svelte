<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import PasswordStrength from '@registry/svelte/password-strength.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<PasswordStrength onchange={(e) => log(e.strong ? 'Strong password' : `Score ${e.score} of 4`)} />
