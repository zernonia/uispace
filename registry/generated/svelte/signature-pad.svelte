<script lang="ts">
  // Generated from registry/signature-pad/signature-pad.spec.mjs: edit the spec, then run `pnpm generate`.
  // Sign with a mouse, pen or finger: smoothed strokes that thin with speed and follow pen pressure; undo and clear.
  import { onMount } from 'svelte'
  import { createSignaturePad } from '@uispace/core/signature-pad'

  let { onchange, class: className }: {
    onchange?: (event: { empty: boolean; dataUrl: string }) => void
    class?: string
  } = $props()

  const controller = createSignaturePad({

    onChange: (event) => onchange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'signature-pad', controller: controller, agent: {'actions':{'undo':'Take back the last stroke.','clear':'Clear the signature.','toDataURL':'Read the signature as a PNG data URL.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="signature-pad" data-us="" bind:this={root} data-empty-pad={view.empty ? '' : undefined} class={className}>
  <div data-slot="signature-pad-surface" role="img" aria-label={view.empty ? 'Signature, empty' : 'Signature'}>
    <canvas data-slot="signature-pad-canvas" aria-hidden="true"></canvas>
  </div>
  {#if view.empty}
    <span data-slot="signature-pad-hint" aria-hidden="true">Sign here</span>
  {/if}
  <span data-slot="signature-pad-line" aria-hidden="true"></span>
  <div data-slot="signature-pad-actions">
    <button type="button" data-slot="signature-pad-undo" disabled={view.empty} onclick={() => controller.undo()}>Undo</button>
    <button type="button" data-slot="signature-pad-clear" disabled={view.empty} onclick={() => controller.clear()}>Clear</button>
  </div>
</div>
