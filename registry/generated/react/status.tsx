'use client'
// Generated from registry/status/status.spec.mjs: edit the spec, then run `pnpm generate`.
// A live dot and label for operational, degraded, down and maintenance states.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createStatus, type StatusKind } from '@uispace/core/status'

export interface StatusProps {
  status?: StatusKind
  label?: string

  /** Added to the root element's classes. */
  className?: string
}

export function Status(props: StatusProps) {
  const [controller] = useState(() => createStatus({ status: props.status, label: props.label }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['span']>(null)

  useEffect(() => controller.setStatus(props.status), [controller, props.status])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'status', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <span data-slot="status" data-us="" ref={root} data-status={state.status} className={props.className}>
      <span data-slot="status-dot" aria-hidden="true"></span>
      <span data-slot="status-label">{state.text}</span>
    </span>
  )
}
