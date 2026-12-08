'use client'
// Generated from registry/qr-code/qr-code.spec.mjs: edit the spec, then run `pnpm generate`.
// Any text or link as a scannable QR code, crisp at any size and in the theme colour; it ripples in on change.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createQrCode, type QrLevel } from '@uiverse/core/qr-code'

export interface QrCodeProps {
  value: string
  level?: QrLevel
  label?: string
}

export function QrCode(props: QrCodeProps) {
  const [controller] = useState(() => createQrCode({ value: props.value, level: props.level, label: props.label }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setValue(props.value), [controller, props.value])
  useEffect(() => controller.setLevel(props.level), [controller, props.level])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="qr-code" ref={root}>
      <canvas data-slot="qr-code-canvas" role="img" aria-label={state.label}></canvas>
    </div>
  )
}
