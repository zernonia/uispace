<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import CookieConsent from '@registry/svelte/cookie-consent.svelte'
  import { useLog } from '../../components/svelte/log'
  import { cookieKinds } from '../items'

  const log = useLog()

</script>

<CookieConsent title={'We use cookies'} text={'Some keep the site working; others help us understand what people use. You choose which.'} kinds={cookieKinds} ondecide={(e) => log(`Accepted ${e.accepted.join(", ") || "none"}`)} />
