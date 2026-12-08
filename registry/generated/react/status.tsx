'use client'
// Generated from registry/status/status.spec.mjs: edit the spec, then run `pnpm generate`.
// A live dot and label for operational, degraded, down and maintenance states.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createStatus, type StatusKind } from '@uiverse/core/status'

export interface StatusProps {
  status?: StatusKind
  label?: string
}

export function Status(props: StatusProps) {
  const [controller] = useState(() => createStatus({ status: props.status, label: props.label }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['span']>(null)

  useEffect(() => controller.setStatus(props.status), [controller, props.status])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <span data-slot="status" ref={root} data-status={state.status}>
      <span data-slot="status-dot" aria-hidden="true"></span>
      <span data-slot="status-label">{state.text}</span>
    </span>
  )
}
