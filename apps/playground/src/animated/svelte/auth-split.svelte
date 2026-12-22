<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import AuthSplit from '@registry/svelte/auth-split.svelte'
  import { useLog } from '../../components/svelte/log'
  import { ledgerApp, authFace } from '../items'

  const log = useLog()

</script>

<AuthSplit brand={'Tally'} signinTitle={'Welcome back'} signupTitle={'Start your free month'} signupText={'No card needed.'} providers={['Google', 'Apple']} app={ledgerApp} quote={'I used to spend Friday afternoons chasing invoices. Now I spend them at the pottery wheel.'} author={'Nadia Okafor'} byline={'Founder, Juno Ceramics'} avatar={authFace} onauthenticate={(e) => log(`${e.mode}: ${e.email}`)} onprovider={(e) => log(`Continue with ${e.provider}`)} />
