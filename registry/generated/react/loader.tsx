'use client'
// Generated from registry/loader/loader.spec.mjs: edit the spec, then run `pnpm generate`.
// A loading indicator in 130-odd styles: dots, bars, rings, spinners, morphing shapes, Apple-style and text loaders. Pure CSS, announced once by its label.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createLoader, type LoaderVariant } from '@uiverse/core/loader'

export interface LoaderProps {
  variant?: LoaderVariant
  label?: string
  text?: string
  size?: 'sm' | 'md' | 'lg'
}

export function Loader(props: LoaderProps) {
  const [controller] = useState(() => createLoader({ variant: props.variant, label: props.label, text: props.text, size: props.size }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['span']>(null)

  useEffect(() => controller.setVariant(props.variant), [controller, props.variant])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => controller.setText(props.text), [controller, props.text])
  useEffect(() => controller.setSize(props.size), [controller, props.size])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <span role="status" data-slot="loader" ref={root} data-size={state.size}>
      <span data-slot="loader-art" aria-hidden="true" data-loader={state.variant} style={{ '--n': state.count } as CSSProperties}>
        {state.parts.map((p) => (
          <i key={p.i} style={{ '--i': p.i } as CSSProperties}>{p.t}</i>
        ))}
      </span>
      <span data-slot="loader-label">{state.label}</span>
    </span>
  )
}
