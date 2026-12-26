// Generated from registry/qr-code/qr-code.spec.mjs: edit the spec, then run `pnpm generate`.
// Any text or link as a scannable QR code, crisp at any size and in the theme colour; it ripples in on change.
import { createEffect, createSignal, onSettled } from 'solid-js'
import { createQrCode, type QrLevel } from '@uispace/core/qr-code'

export interface QrCodeProps {
  value: string
  level?: QrLevel
  label?: string

  /** Added to the root element's classes. */
  class?: string
}

export function QrCode(props: QrCodeProps) {
  const controller = createQrCode({
    value: props.value,
    level: props.level,
    label: props.label,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.value, (value) => controller.setValue(value))
  createEffect(() => props.level, (value) => controller.setLevel(value))
  createEffect(() => props.label, (value) => controller.setLabel(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'qr-code', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="qr-code" role="img" data-us="" ref={root} aria-label={state().label} class={props.class}>
      <canvas data-slot="qr-code-canvas" aria-hidden="true"></canvas>
    </div>
  )
}
