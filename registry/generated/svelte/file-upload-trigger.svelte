<script lang="ts">
  // Generated from registry/file-upload/file-upload.spec.mjs: edit the spec, then run `pnpm generate`.
  // A button that opens the file chooser. Its children are its label.
  import type { Snippet } from 'svelte'
  import { getFileUploadContext } from './file-upload-context'

  let { children }: {
    children?: Snippet
  } = $props()

  const context = getFileUploadContext('Trigger')
  const controller = context.controller
</script>

<button type="button" data-slot="file-upload-browse" onclick={() => controller.browse()}>
  {#if children}
    {@render children()}
  {:else}
    Browse files
  {/if}
</button>
