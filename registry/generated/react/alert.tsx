'use client'
// Generated from registry/alert/alert.spec.mjs: edit the spec, then run `pnpm generate`.
// A callout with an optional icon, a title and a description, in five tones.
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { createAlert, type AlertVariant } from '@uispace/core/alert'

export interface AlertProps {
  variant?: AlertVariant

  icon?: ReactNode
  title?: ReactNode
  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function Alert(props: AlertProps) {
  const [controller] = useState(() => createAlert({ variant: props.variant }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setVariant(props.variant), [controller, props.variant])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'alert', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div role="alert" data-slot="alert" data-us="" ref={root} data-variant={state.variant ?? 'default'} className={props.className}>
      <span data-slot="alert-icon" aria-hidden="true">{props.icon}</span>
      <div data-slot="alert-title">{props.title}</div>
      <div data-slot="alert-description">{props.children}</div>
    </div>
  )
}
