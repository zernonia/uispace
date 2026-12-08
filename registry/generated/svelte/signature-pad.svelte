<script lang="ts">
  // Generated from registry/signature-pad/signature-pad.spec.mjs: edit the spec, then run `pnpm generate`.
  // Sign with a mouse, pen or finger: smoothed strokes that thin with speed and follow pen pressure; undo and clear.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createSignaturePad } from '@uiverse/core/signature-pad'

  let { onchange }: {
    onchange?: (event: { empty: boolean; dataUrl: string }) => void
  } = $props()

  const controller = createSignaturePad({

    onChange: (event) => onchange?.(event),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="signature-pad" bind:this={root} data-empty-pad={state.empty ? '' : undefined}>
  <canvas data-slot="signature-pad-canvas" role="img" aria-label="Signature"></canvas>
  {#if state.empty}
    <span data-slot="signature-pad-hint" aria-hidden="true">Sign here</span>
  {/if}
  <span data-slot="signature-pad-line" aria-hidden="true"></span>
  <div data-slot="signature-pad-actions">
    <button type="button" data-slot="signature-pad-undo" disabled={state.empty} onclick={() => controller.undo()}>Undo</button>
    <button type="button" data-slot="signature-pad-clear" disabled={state.empty} onclick={() => controller.clear()}>Clear</button>
  </div>
</div>
