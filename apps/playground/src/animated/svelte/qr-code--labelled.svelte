<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import QrCode from '@registry/svelte/qr-code.svelte'

  let value = $state('https://uispace.dev')
</script>

<div data-slot="stack">
  <QrCode value={value} label={'Scan to open the docs'} />
  <div data-slot="controls"><button type="button" onclick={() => (value = value.endsWith('/components/') ? 'https://uispace.dev' : 'https://uispace.dev/components/')}>Change link</button></div>
</div>
