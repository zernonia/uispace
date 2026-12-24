<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Clipboard from '@registry/svelte/clipboard.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<div class="demo-scene scene-field">
  <small class="scene-eyebrow">API key</small><b>Your secret key</b>
  <Clipboard value={'sk_live_7Q2K91XPv3'} oncopied={(e) => log('Key copied')} />
  <p class="scene-hint">Keep it on the server.</p>
</div>
