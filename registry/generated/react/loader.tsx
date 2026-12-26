'use client'
// Generated from registry/loader/loader.spec.mjs: edit the spec, then run `pnpm generate`.
// A loading indicator in 130-odd styles: dots, bars, rings, spinners, morphing shapes, Apple-style and text loaders. Pure CSS, announced once by its label.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createLoader, type LoaderVariant } from '@uispace/core/loader'

export interface LoaderProps {
  variant?: LoaderVariant
  label?: string
  text?: string
  size?: 'sm' | 'md' | 'lg'

  /** Added to the root element's classes. */
  className?: string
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
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'loader', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <span role="status" data-slot="loader" data-us="" ref={root} data-size={state.size} className={props.className}>
      <span data-slot="loader-art" aria-hidden="true" data-loader={state.variant} style={{ '--n': state.count } as CSSProperties}>
        {state.parts.map((p) => (
          <i key={p.i} style={{ '--i': p.i } as CSSProperties}>{p.t}</i>
        ))}
      </span>
      <span data-slot="loader-label">{state.label}</span>
    </span>
  )
}
