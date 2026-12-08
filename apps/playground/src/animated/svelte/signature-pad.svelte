<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import SignaturePad from '@registry/svelte/signature-pad.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<SignaturePad onchange={(e) => log(e.empty ? 'Cleared' : 'Signed')} />
