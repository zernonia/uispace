<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import SplitFlap from '@registry/svelte/split-flap.svelte'
  import { boards, boardHello } from '../items'

  let at = $state(0)
</script>

<SplitFlap lines={boardHello} label={'Greeting'} />
