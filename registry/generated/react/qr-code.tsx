'use client'
// Generated from registry/qr-code/qr-code.spec.mjs: edit the spec, then run `pnpm generate`.
// Any text or link as a scannable QR code, crisp at any size and in the theme colour; it ripples in on change.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createQrCode, type QrLevel } from '@uispace/core/qr-code'

export interface QrCodeProps {
  value: string
  level?: QrLevel
  label?: string

  /** Added to the root element's classes. */
  className?: string
}

export function QrCode(props: QrCodeProps) {
  const [controller] = useState(() => createQrCode({ value: props.value, level: props.level, label: props.label }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setValue(props.value), [controller, props.value])
  useEffect(() => controller.setLevel(props.level), [controller, props.level])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'qr-code', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="qr-code" role="img" data-us="" ref={root} aria-label={state.label} className={props.className}>
      <canvas data-slot="qr-code-canvas" aria-hidden="true"></canvas>
    </div>
  )
}
