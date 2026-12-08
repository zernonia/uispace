<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import HeroProduct from '@registry/svelte/hero-product.svelte'
  import { useLog } from '../../components/svelte/log'
  import { ledgerApp } from '../items'

  const log = useLog()

</script>

<HeroProduct badge={'Invoices now chase themselves'} title={'Get paid before the coffee gets cold'} highlight={'coffee gets cold'} subtitle={'Tally sends the invoice, nudges the client on day three and reconciles the payment, so the studio can get back to the work.'} primary={'Start a free month'} secondary={'See it in 90 seconds'} note={'No card. Cancel by deleting your account.'} app={ledgerApp} onaction={(e) => log(`Clicked ${e.action}`)} />
