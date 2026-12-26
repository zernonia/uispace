// Generated from registry/barcode/barcode.spec.mjs: edit the spec, then run `pnpm generate`.
// Barcodes that scan: Code 128, EAN-13, UPC-A and Code 39 as crisp SVG, with the check digit worked out for you. The bars grow in when the value changes.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createBarcode, type BarcodeFormat } from '@uispace/core/barcode'

export interface BarcodeProps {
  value: string
  format?: BarcodeFormat
  showText?: boolean
  label?: string

  /** Added to the root element's classes. */
  class?: string
}

export function Barcode(props: BarcodeProps) {
  const controller = createBarcode({
    value: props.value,
    format: props.format,
    showText: props.showText,
    label: props.label,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['figure']

  createEffect(() => props.value, (value) => controller.setValue(value))
  createEffect(() => props.format, (value) => controller.setFormat(value))
  createEffect(() => props.showText, (value) => controller.setShowText(value))
  createEffect(() => props.label, (value) => controller.setLabel(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'barcode', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <figure data-slot="barcode" data-us="" ref={root} data-invalid={state().ok ? undefined : ''} class={props.class}>
      <Show when={state().ok} fallback={<p data-slot="barcode-error" role="alert">{state().label}</p>}>
        <svg data-slot="barcode-bars" preserveAspectRatio="none" role="img" viewBox={state().box} aria-label={state().label} style={{ '--w': state().width }}>
          <For each={state().bars} keyed={(b: any) => b.id}>
            {(b$: () => any) => (
              <rect y="0" height="60" x={b$().x} width={b$().w} style={{ '--d': b$().d }}></rect>
            )}
          </For>
        </svg>
      </Show>
      <Show when={state().text}>
        <figcaption data-slot="barcode-text" aria-hidden="true">{state().text}</figcaption>
      </Show>
    </figure>
  )
}
