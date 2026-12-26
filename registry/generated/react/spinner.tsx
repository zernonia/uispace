'use client'
// Generated from registry/spinner/spinner.spec.mjs: edit the spec, then run `pnpm generate`.
// A loading indicator, announced to screen readers by its label.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createSpinner } from '@uispace/core/spinner'

export interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg'
  label?: string

  /** Added to the root element's classes. */
  className?: string
}

export function Spinner(props: SpinnerProps) {
  const [controller] = useState(() => createSpinner({ size: props.size, label: props.label }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['span']>(null)

  useEffect(() => controller.setSize(props.size), [controller, props.size])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'spinner', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <span role="status" data-slot="spinner" data-us="" ref={root} data-size={state.size ?? 'md'} className={props.className}>
      <span data-slot="spinner-ring" aria-hidden="true"></span>
      <span data-slot="spinner-label">{state.label ?? 'Loading…'}</span>
    </span>
  )
}
