'use client'
// Generated from registry/barcode/barcode.spec.mjs: edit the spec, then run `pnpm generate`.
// Barcodes that scan: Code 128, EAN-13, UPC-A and Code 39 as crisp SVG, with the check digit worked out for you. The bars grow in when the value changes.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createBarcode, type BarcodeFormat } from '@uispace/core/barcode'

export interface BarcodeProps {
  value: string
  format?: BarcodeFormat
  showText?: boolean
  label?: string

  /** Added to the root element's classes. */
  className?: string
}

export function Barcode(props: BarcodeProps) {
  const [controller] = useState(() => createBarcode({ value: props.value, format: props.format, showText: props.showText, label: props.label }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['figure']>(null)

  useEffect(() => controller.setValue(props.value), [controller, props.value])
  useEffect(() => controller.setFormat(props.format), [controller, props.format])
  useEffect(() => controller.setShowText(props.showText), [controller, props.showText])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'barcode', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <figure data-slot="barcode" data-us="" ref={root} data-invalid={state.ok ? undefined : ''} className={props.className}>
      {state.ok ? (
        <svg data-slot="barcode-bars" preserveAspectRatio="none" role="img" viewBox={state.box} aria-label={state.label} style={{ '--w': state.width } as CSSProperties}>
          {state.bars.map((b) => (
            <rect key={b.id} y="0" height="60" x={b.x} width={b.w} style={{ '--d': b.d } as CSSProperties}></rect>
          ))}
        </svg>
      ) : (
        <p data-slot="barcode-error" role="alert">{state.label}</p>
      )}
      {state.text ? (
        <figcaption data-slot="barcode-text" aria-hidden="true">{state.text}</figcaption>
      ) : null}
    </figure>
  )
}
