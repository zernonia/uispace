<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import QrCode from '@registry/svelte/qr-code.svelte'

  let value = $state('https://uiverse.zernonia.workers.dev')
</script>

<div data-slot="stack">
  <QrCode value={value} label={'Scan to open the docs'} />
  <div data-slot="controls"><button type="button" onclick={() => (value = value.endsWith('/components/') ? 'https://uiverse.zernonia.workers.dev' : 'https://uiverse.zernonia.workers.dev/components/')}>Change link</button></div>
</div>
