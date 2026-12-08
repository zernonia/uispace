'use client'
// Generated from registry/button-group/button-group.spec.mjs: edit the spec, then run `pnpm generate`.
// Buttons joined into one control, horizontal or vertical.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createButtonGroup } from '@uiverse/core/button-group'

export interface ButtonGroupProps {
  orientation?: 'horizontal' | 'vertical'

  children?: ReactNode
}

export function ButtonGroup(props: ButtonGroupProps) {
  const [controller] = useState(() => createButtonGroup({ orientation: props.orientation }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setOrientation(props.orientation), [controller, props.orientation])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div role="group" data-slot="button-group" ref={root} data-orientation={state.orientation ?? 'horizontal'}>{props.children}</div>
  )
}
