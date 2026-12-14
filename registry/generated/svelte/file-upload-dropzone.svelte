<script lang="ts">
  // Generated from registry/file-upload/file-upload.spec.mjs: edit the spec, then run `pnpm generate`.
  // The area files are dropped on; it lifts while they are dragged over. Its children replace the prompt.
  import type { Snippet } from 'svelte'
  import { getFileUploadContext } from './file-upload-context'

  let { children }: {
    children?: Snippet
  } = $props()

  const context = getFileUploadContext('Dropzone')
  const controller = context.controller
  let view = $derived(context.state)
</script>

<div data-slot="file-upload-zone" data-over={view.over ? '' : undefined}>
  {#if children}
    {@render children()}
  {:else}
    <span data-slot="file-upload-icon" aria-hidden="true"></span>
    <p data-slot="file-upload-prompt">
      <b>Drop files here</b>
      <span>or</span>
      <button type="button" data-slot="file-upload-browse" onclick={() => controller.browse()}>browse</button>
    </p>
    <small>{view.hint}</small>
  {/if}
</div>
