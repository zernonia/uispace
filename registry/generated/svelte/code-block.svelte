<script lang="ts">
  // Generated from registry/code-block/code-block.spec.mjs: edit the spec, then run `pnpm generate`.
  // Code with a file name, line numbers, highlighted lines and a copy button; long blocks fold with Show more.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createCodeBlock } from '@uiverse/core/code-block'

  let { code, filename, highlight, oncopied }: {
    code: string
    filename?: string
    highlight?: string
    oncopied?: (event: { code: string }) => void
  } = $props()

  const controller = createCodeBlock({
    code: untrack(() => code),
    filename: untrack(() => filename),
    highlight: untrack(() => highlight),
    onCopy: (event) => oncopied?.(event),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setCode(code))
  $effect(() => controller.setFilename(filename))
  $effect(() => controller.setHighlight(highlight))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<figure data-slot="code-block" bind:this={root} data-clipped={state.clipped ? '' : undefined}>
  <figcaption data-slot="code-block-head">
    <span data-slot="code-block-name">{state.filename}</span>
    <button type="button" data-slot="code-block-copy" aria-label={state.copied ? 'Copied' : 'Copy code'} data-copied={state.copied ? '' : undefined} onclick={() => controller.copy()}><span data-slot="clipboard-icon" aria-hidden="true"></span></button>
  </figcaption>
  <pre data-slot="code-block-pre" tabindex="0">
    <code>
      {#each state.lines as line (line.n)}
        <span data-slot="code-block-line" data-marked={line.marked ? '' : undefined}>
          <span data-slot="code-block-number" aria-hidden="true">{line.n}</span>
          <span data-slot="code-block-text">{line.text}</span>
        </span>
      {/each}
    </code>
  </pre>
  {#if state.long}
    <button type="button" data-slot="code-block-more" onclick={() => controller.toggleExpand()}>{state.expanded ? 'Show less' : 'Show more'}</button>
  {/if}
</figure>
