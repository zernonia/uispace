<script lang="ts">
  // Generated from registry/dev-explorer/dev-explorer.spec.mjs: edit the spec, then run `pnpm generate`.
  // A code explorer: a file tree beside the open file, with its path as a breadcrumb.
  import { onMount, untrack } from 'svelte'
  import { createDevExplorer, type FileNode } from '@uispace/core/blocks/dev-explorer'
  import FileTree from './file-tree.svelte'
  import Breadcrumb from './breadcrumb.svelte'
  import CodeBlock from './code-block.svelte'

  let { heading, subheading, files, contents, open, onselect, class: className }: {
    heading?: string
    subheading?: string
    files: FileNode[]
    contents: Record<string, string>
    open?: string
    onselect?: (event: { id: string; path: string }) => void
    class?: string
  } = $props()

  const controller = createDevExplorer({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    files: untrack(() => files),
    contents: untrack(() => contents),
    open: untrack(() => open),
    onSelect: (event) => onselect?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setFiles(files))
  $effect(() => controller.setContents(contents))
  $effect(() => controller.setOpen(open))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'dev-explorer', controller: controller, agent: {'actions':{'select':'Open a file: pass its id and its path.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="dev-explorer" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="dev-explorer-grid">
    <article data-slot="block-panel" data-panel="files">
      <header data-slot="block-panel-head"><h3>Files</h3></header>
      <FileTree items={view.files} onselect={($event) => controller.select($event.id, $event.path)} />
    </article>
    <article data-slot="block-panel" data-panel="code">
      <header data-slot="block-panel-head"><h3>{view.filename}</h3></header>
      <Breadcrumb items={view.crumbs} />
      <CodeBlock code={view.code} filename={view.filename} />
    </article>
  </div>
</section>
