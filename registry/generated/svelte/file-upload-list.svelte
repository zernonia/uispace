<script lang="ts">
  // Generated from registry/file-upload/file-upload.spec.mjs: edit the spec, then run `pnpm generate`.
  // The files, each with its progress, its status and a remove button.
  import { getFileUploadContext } from './file-upload-context'

  const context = getFileUploadContext('List')
  const controller = context.controller
  let view = $derived(context.state)
</script>

{#if view.any}
  <ul data-slot="file-upload-list" aria-live="polite">
    {#each view.files as f (f.id)}
      <li data-slot="file-upload-file" data-status={f.status} style:--pct={f.pct} style:--i={f.i}>
        <span data-slot="file-upload-glyph" aria-hidden="true"></span>
        <span data-slot="file-upload-name"><b>{f.name}</b><small>{f.size} · {f.note}</small></span>
        <span data-slot="file-upload-bar" aria-hidden="true"></span>
        <button type="button" data-slot="file-upload-remove" aria-label="Remove" onclick={() => controller.remove(f.id)}>×</button>
      </li>
    {/each}
  </ul>
{/if}
