<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import SignaturePad from '@registry/svelte/signature-pad.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<div class="demo-scene scene-doc">
  <p class="scene-text"><b>Freelance agreement</b> I accept the scope, the fee of $4,800 and the dates above.</p>
  <SignaturePad onchange={(e) => log(e.empty ? 'Cleared' : 'Signed')} />
  <p class="scene-hint">Sign with a mouse, a finger or a pen</p>
</div>
