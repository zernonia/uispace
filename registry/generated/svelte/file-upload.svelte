<script lang="ts">
  // Generated from registry/file-upload/file-upload.spec.mjs: edit the spec, then run `pnpm generate`.
  // A drop zone that lifts and glows as files are dragged over it; each dropped or chosen file goes up with its own progress bar and ends in a tick.
  import { onMount, untrack } from 'svelte'
  import { createFileUpload, type SendFile } from '@uispace/core/file-upload'

  let { accept, maxMb, hint, send, onadd, onupload, class: className }: {
    accept?: string
    maxMb?: number
    hint?: string
    send?: SendFile
    onadd?: (event: { file: File }) => void
    onupload?: (event: { name: string; file: File; result: unknown }) => void
    class?: string
  } = $props()

  const controller = createFileUpload({
    accept: untrack(() => accept),
    maxMb: untrack(() => maxMb),
    hint: untrack(() => hint),
    send: untrack(() => send),
    onAdd: (event) => onadd?.(event),
    onUpload: (event) => onupload?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setAccept(accept))
  $effect(() => controller.setMaxMb(maxMb))
  $effect(() => controller.setHint(hint))
  $effect(() => controller.setSend(send))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'file-upload', controller: controller, agent: {'actions':{'remove':'Remove a file from the list: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="file-upload" data-us="" bind:this={root} class={className}>
  <div data-slot="file-upload-zone" data-over={view.over ? '' : undefined}>
    <span data-slot="file-upload-icon" aria-hidden="true"></span>
    <p data-slot="file-upload-prompt">
      <b>Drop files here</b>
      <span>or</span>
      <button type="button" data-slot="file-upload-browse" onclick={() => controller.browse()}>browse</button>
    </p>
    <small>{view.hint}</small>
    <input type="file" multiple hidden data-slot="file-upload-input" tabindex="-1" accept={view.accept} />
  </div>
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
</div>
