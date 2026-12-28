<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import SlideToConfirm from '@registry/svelte/slide-to-confirm.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()
  let now = $state('idle')
</script>

<div class="demo-scene scene-pay">
  <span class="scene-who"><b>Ferry, two bikes</b><small>Saturday, 12:15 from Halden</small></span><strong class="scene-sum">€38.00</strong>
  <div data-slot="stack">
    <SlideToConfirm label={'Slide to pay'} doneLabel={'Paid'} status={now} failedLabel={'Card declined'} onconfirm={(e) => { now = 'pending'; log(`Paid €38.00`) }} />
    <div data-slot="controls"><button type="button" onclick={() => (now = 'done')}>It went through</button><button type="button" onclick={() => (now = 'failed')}>It failed</button><button type="button" onclick={() => (now = 'idle')}>Again</button></div>
  </div>
</div>
