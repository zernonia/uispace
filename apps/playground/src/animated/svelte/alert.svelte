<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Alert from '@registry/svelte/alert.svelte'
  import { cycle, alertVariants } from '../items'

  let variant = $state('info')
</script>

<div data-slot="stack">
  <Alert variant={variant}><span>Every component ships in six frameworks from one spec.</span>{#snippet icon()}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="9"></circle><path d="M12 8h.01M11 12h1v5h1"></path></svg>{/snippet}{#snippet title()}<span>Heads up</span>{/snippet}</Alert>
  <div data-slot="controls"><button type="button" onclick={() => (variant = cycle(alertVariants, variant))}>Next tone</button></div>
</div>
