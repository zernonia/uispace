'use client'
// Generated from registry/toggle-group/toggle-group.spec.mjs: edit the spec, then run `pnpm generate`.
// Options where one (or several) can be on; a pill springs to the chosen one. Arrow keys move between them.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createToggleGroup, type ToggleOption } from '@uispace/core/toggle-group'

export interface ToggleGroupProps {
  items: ToggleOption[]
  value?: string[]
  multiple?: boolean
  onValueChange?: (event: { value: string[] }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function ToggleGroup(props: ToggleGroupProps) {
  const [controller] = useState(() => createToggleGroup({ items: props.items, value: props.value, multiple: props.multiple }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onValueChange: props.onValueChange })
  })
  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => controller.setValue(props.value), [controller, props.value])
  useEffect(() => controller.setMultiple(props.multiple), [controller, props.multiple])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'toggle-group', controller: controller, agent: {'actions':{'toggle':'Switch an option on or off: pass its value.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div role="group" data-slot="toggle-group" data-us="" ref={root} data-multiple={state.multiple ? '' : undefined} className={props.className}>
      <span data-slot="toggle-group-pill" aria-hidden="true"></span>
      {state.items.map((item) => (
        <button key={item.value} type="button" data-slot="toggle-group-item" data-value={item.value} aria-pressed={item.on ? 'true' : 'false'} tabIndex={item.tabindex} disabled={item.disabled} onClick={() => controller.toggle(item.value)}>{item.label}</button>
      ))}
    </div>
  )
}
