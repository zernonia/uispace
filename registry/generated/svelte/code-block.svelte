<script lang="ts">
  // Generated from registry/code-block/code-block.spec.mjs: edit the spec, then run `pnpm generate`.
  // Code with a file name, line numbers, highlighted lines and a copy button; long blocks fold with Show more.
  import { onMount, untrack } from 'svelte'
  import { createCodeBlock } from '@uispace/core/code-block'

  let { code, filename, highlight, oncopied, class: className }: {
    code: string
    filename?: string
    highlight?: string
    oncopied?: (event: { code: string }) => void
    class?: string
  } = $props()

  const controller = createCodeBlock({
    code: untrack(() => code),
    filename: untrack(() => filename),
    highlight: untrack(() => highlight),
    onCopy: (event) => oncopied?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setCode(code))
  $effect(() => controller.setFilename(filename))
  $effect(() => controller.setHighlight(highlight))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'code-block', controller: controller, agent: {'actions':{'toggleExpand':'Unfold a long block, or fold it again.','copy':'Copy the code to the clipboard.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<figure data-slot="code-block" data-us="" bind:this={root} data-clipped={view.clipped ? '' : undefined} class={className}>
  <figcaption data-slot="code-block-head">
    <span data-slot="code-block-name">{view.filename}</span>
    <button type="button" data-slot="code-block-copy" aria-label={view.copied ? 'Copied' : 'Copy code'} data-copied={view.copied ? '' : undefined} onclick={() => controller.copy()}><span data-slot="clipboard-icon" aria-hidden="true"></span></button>
  </figcaption>
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <pre data-slot="code-block-pre" tabindex="0">
    <code>
      {#each view.lines as line (line.n)}
        <span data-slot="code-block-line" data-marked={line.marked ? '' : undefined}>
          <span data-slot="code-block-number" aria-hidden="true">{line.n}</span>
          <span data-slot="code-block-text">{line.text}</span>
        </span>
      {/each}
    </code>
  </pre>
  {#if view.long}
    <button type="button" data-slot="code-block-more" onclick={() => controller.toggleExpand()}>{view.expanded ? 'Show less' : 'Show more'}</button>
  {/if}
</figure>
