<script lang="ts">
  // Generated from registry/barcode/barcode.spec.mjs: edit the spec, then run `pnpm generate`.
  // Barcodes that scan: Code 128, EAN-13, UPC-A and Code 39 as crisp SVG, with the check digit worked out for you. The bars grow in when the value changes.
  import { onMount, untrack } from 'svelte'
  import { createBarcode, type BarcodeFormat } from '@uispace/core/barcode'

  let { value, format, showText, label, class: className }: {
    value: string
    format?: BarcodeFormat
    showText?: boolean
    label?: string
    class?: string
  } = $props()

  const controller = createBarcode({
    value: untrack(() => value),
    format: untrack(() => format),
    showText: untrack(() => showText),
    label: untrack(() => label),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setValue(value))
  $effect(() => controller.setFormat(format))
  $effect(() => controller.setShowText(showText))
  $effect(() => controller.setLabel(label))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'barcode', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<figure data-slot="barcode" data-us="" bind:this={root} data-invalid={view.ok ? undefined : ''} class={className}>
  {#if view.ok}
    <svg data-slot="barcode-bars" preserveAspectRatio="none" role="img" viewBox={view.box} aria-label={view.label} style:--w={view.width}>
      {#each view.bars as b (b.id)}
        <rect y="0" height="60" x={b.x} width={b.w} style:--d={b.d}></rect>
      {/each}
    </svg>
  {:else}
    <p data-slot="barcode-error" role="alert">{view.label}</p>
  {/if}
  {#if view.text}
    <figcaption data-slot="barcode-text" aria-hidden="true">{view.text}</figcaption>
  {/if}
</figure>
