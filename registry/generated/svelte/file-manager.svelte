<script lang="ts">
  // Generated from registry/file-manager/file-manager.spec.mjs: edit the spec, then run `pnpm generate`.
  // A file manager: the tree, details of the file picked, and an upload area whose files join an Uploads folder.
  import { onMount, untrack } from 'svelte'
  import { createFileManager, type FileNode, type SendFile } from '@uispace/core/blocks/file-manager'
  import FileTree from './file-tree.svelte'
  import DataList from './data-list.svelte'
  import FileUpload from './file-upload.svelte'

  let { heading, subheading, files, send, onadd, onupload, onopen, class: className }: {
    heading?: string
    subheading?: string
    files: FileNode[]
    send?: SendFile
    onadd?: (event: { file: File }) => void
    onupload?: (event: { name: string; file: File; result: unknown }) => void
    onopen?: (event: { id: string; path: string }) => void
    class?: string
  } = $props()

  const controller = createFileManager({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    files: untrack(() => files),
    send: untrack(() => send),
    onAdd: (event) => onadd?.(event),
    onUpload: (event) => onupload?.(event),
    onOpen: (event) => onopen?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setFiles(files))
  $effect(() => controller.setSend(send))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'file-manager', controller: controller, agent: {'actions':{'select':'Show a file’s details: pass its id and its path.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="file-manager" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="file-manager-grid">
    <article data-slot="block-panel" data-panel="files">
      <header data-slot="block-panel-head">
        <h3>Files</h3>
        <span data-slot="block-note">{view.count}</span>
      </header>
      <FileTree items={view.files} onselect={($event) => controller.select($event.id, $event.path)} />
    </article>
    <div data-slot="file-manager-side">
      <article data-slot="block-panel" data-panel="details">
        <header data-slot="block-panel-head"><h3>Details</h3></header>
        {#if view.picked}
          <DataList items={view.details} />
        {:else}
          <p data-slot="block-note">Pick a file to see its details.</p>
        {/if}
      </article>
      <article data-slot="block-panel" data-panel="upload">
        <header data-slot="block-panel-head"><h3>Upload</h3></header>
        <FileUpload hint="Anything up to 10 MB" send={view.send} onadd={($event) => controller.added($event.file)} onupload={($event) => controller.upload($event)} />
      </article>
    </div>
  </div>
</section>
