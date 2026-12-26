'use client'
// Generated from registry/button-group/button-group.spec.mjs: edit the spec, then run `pnpm generate`.
// Buttons joined into one control, horizontal or vertical.
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { createButtonGroup } from '@uispace/core/button-group'

export interface ButtonGroupProps {
  orientation?: 'horizontal' | 'vertical'

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function ButtonGroup(props: ButtonGroupProps) {
  const [controller] = useState(() => createButtonGroup({ orientation: props.orientation }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setOrientation(props.orientation), [controller, props.orientation])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'button-group', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div role="group" data-slot="button-group" data-us="" ref={root} data-orientation={state.orientation ?? 'horizontal'} className={props.className}>{props.children}</div>
  )
}
