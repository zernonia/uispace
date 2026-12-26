<script lang="ts">
  // Generated from registry/qr-code/qr-code.spec.mjs: edit the spec, then run `pnpm generate`.
  // Any text or link as a scannable QR code, crisp at any size and in the theme colour; it ripples in on change.
  import { onMount, untrack } from 'svelte'
  import { createQrCode, type QrLevel } from '@uispace/core/qr-code'

  let { value, level, label, class: className }: {
    value: string
    level?: QrLevel
    label?: string
    class?: string
  } = $props()

  const controller = createQrCode({
    value: untrack(() => value),
    level: untrack(() => level),
    label: untrack(() => label),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setValue(value))
  $effect(() => controller.setLevel(level))
  $effect(() => controller.setLabel(label))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'qr-code', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="qr-code" role="img" data-us="" bind:this={root} aria-label={view.label} class={className}>
  <canvas data-slot="qr-code-canvas" aria-hidden="true"></canvas>
</div>
