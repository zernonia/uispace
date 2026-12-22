<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import HeroRequest from '@registry/svelte/hero-request.svelte'
  import { useLog } from '../../components/svelte/log'
  import { requestSamples, requestCases } from '../items'

  const log = useLog()

</script>

<HeroRequest heading={'Send it once. It arrives.'} subheading={'One endpoint for WhatsApp, SMS, email and push. If one channel can’t reach someone, the next one does.'} primary={'Get API keys'} secondary={'Read the docs'} note={'1,000 messages free every month. No card.'} samples={requestSamples} cases={requestCases} sender={'Corner Bakery'} message={'Your order is ready. Show 4829 at the counter.'} onaction={(e) => log(`Clicked ${e.action}`)} onsend={(e) => log(`Sent to ${e.id}`)} />
