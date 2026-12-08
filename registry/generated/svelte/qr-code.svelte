<script lang="ts">
  // Generated from registry/qr-code/qr-code.spec.mjs: edit the spec, then run `pnpm generate`.
  // Any text or link as a scannable QR code, crisp at any size and in the theme colour; it ripples in on change.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createQrCode, type QrLevel } from '@uiverse/core/qr-code'

  let { value, level, label }: {
    value: string
    level?: QrLevel
    label?: string
  } = $props()

  const controller = createQrCode({
    value: untrack(() => value),
    level: untrack(() => level),
    label: untrack(() => label),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setValue(value))
  $effect(() => controller.setLevel(level))
  $effect(() => controller.setLabel(label))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="qr-code" bind:this={root}>
  <canvas data-slot="qr-code-canvas" role="img" aria-label={state.label}></canvas>
</div>
