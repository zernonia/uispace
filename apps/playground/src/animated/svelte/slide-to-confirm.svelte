<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import SlideToConfirm from '@registry/svelte/slide-to-confirm.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<div class="demo-scene scene-pay">
  <span class="scene-who"><b>Ferry, two bikes</b><small>Saturday, 12:15 from Halden</small></span><strong class="scene-sum">€38.00</strong>
  <SlideToConfirm label={'Slide to pay'} doneLabel={'Paid. See you on board'} onconfirm={(e) => log(`Paid €38.00`)} />
</div>
