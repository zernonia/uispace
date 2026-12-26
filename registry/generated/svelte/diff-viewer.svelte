<script lang="ts">
  // Generated from registry/diff-viewer/diff-viewer.spec.mjs: edit the spec, then run `pnpm generate`.
  // A code diff in one column or side by side: removed and added lines in red and green, long unchanged runs folded into a bar that opens in place.
  import { onMount, untrack } from 'svelte'
  import { createDiffViewer } from '@uispace/core/diff-viewer'

  let { original, changed, file, mode, context, class: className }: {
    original: string
    changed: string
    file?: string
    mode?: 'unified' | 'split'
    context?: number
    class?: string
  } = $props()

  const controller = createDiffViewer({
    original: untrack(() => original),
    changed: untrack(() => changed),
    file: untrack(() => file),
    mode: untrack(() => mode),
    context: untrack(() => context),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setOriginal(original))
  $effect(() => controller.setChanged(changed))
  $effect(() => controller.setFile(file))
  $effect(() => controller.setMode(mode))
  $effect(() => controller.setContext(context))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'diff-viewer', controller: controller, agent: {'actions':{'unfold':'Open a folded run of unchanged lines: pass its index.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="diff-viewer" data-us="" bind:this={root} data-mode={view.split ? 'split' : 'unified'} class={className}>
  <header data-slot="diff-viewer-head">
    <b>{view.file}</b>
    <span data-slot="diff-viewer-stats"><ins>{view.added}</ins><del>{view.removed}</del></span>
    <div data-slot="diff-viewer-modes" role="group" aria-label="Layout">
      <button type="button" aria-pressed={view.unified ? 'true' : 'false'} onclick={() => controller.setModeTo('unified')}>Unified</button>
      <button type="button" aria-pressed={view.split ? 'true' : 'false'} onclick={() => controller.setModeTo('split')}>Split</button>
    </div>
  </header>
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <div data-slot="diff-viewer-body" role="region" aria-label="Changes" tabindex="0">
    {#each view.rows as r (r.id)}
      <div data-slot="diff-viewer-line">
        {#if r.fold}
          <button type="button" data-slot="diff-viewer-fold" onclick={() => controller.unfold(r.at)}>{r.text}</button>
        {:else}
          {#if view.split}
            <div data-slot="diff-viewer-row" data-split="">
              <span data-slot="diff-viewer-num">{r.a}</span>
              <code data-kind={r.leftKind}>{r.left}</code>
              <span data-slot="diff-viewer-num">{r.b}</span>
              <code data-kind={r.rightKind}>{r.right}</code>
            </div>
          {:else}
            <div data-slot="diff-viewer-row" data-kind={r.kind}>
              <span data-slot="diff-viewer-num">{r.a}</span>
              <span data-slot="diff-viewer-num">{r.b}</span>
              <span data-slot="diff-viewer-sign" aria-hidden="true">{r.sign}</span>
              <code>{r.text}</code>
            </div>
          {/if}
        {/if}
      </div>
    {/each}
  </div>
</section>
