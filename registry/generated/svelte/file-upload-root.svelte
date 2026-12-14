<script lang="ts">
  // Generated from registry/file-upload/file-upload.spec.mjs: edit the spec, then run `pnpm generate`.
  // The file upload as parts: holds the files and their uploads, and reports each one done (`upload`). Without a Dropzone, files can be dropped anywhere inside it.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createFileUpload } from '@uispace/core/file-upload'
  import { setFileUploadContext } from './file-upload-context'

  let { accept, maxMb, hint, onupload, children }: {
    accept?: string
    maxMb?: number
    hint?: string
    onupload?: (event: { name: string }) => void
    children?: Snippet
  } = $props()

  const controller = createFileUpload({
    accept: untrack(() => accept),
    maxMb: untrack(() => maxMb),
    hint: untrack(() => hint),
    onUpload: (event) => onupload?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement
  setFileUploadContext({ controller, get state() { return (view) } })

  $effect(() => controller.setAccept(accept))
  $effect(() => controller.setMaxMb(maxMb))
  $effect(() => controller.setHint(hint))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'file-upload', controller: controller, agent: {'actions':{'remove':'Remove a file from the list: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="file-upload" bind:this={root}>
  {@render children?.()}
  <input type="file" multiple hidden data-slot="file-upload-input" tabindex="-1" accept={view.accept} />
</div>
