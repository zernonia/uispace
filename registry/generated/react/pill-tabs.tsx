'use client'
// Generated from registry/pill-tabs/pill-tabs.spec.mjs: edit the spec, then run `pnpm generate`.
// Tabs with a raised pill that springs to the chosen one, and a faint pill that follows the pointer.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createPillTabs, type PillTab } from '@uispace/core/pill-tabs'

export interface PillTabsProps {
  items: PillTab[]
  value?: string
  onChange?: (event: { item: PillTab }) => void
}

export function PillTabs(props: PillTabsProps) {
  const [controller] = useState(() => createPillTabs({ items: props.items, value: props.value }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onChange: props.onChange })
  })
  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => controller.setValue(props.value), [controller, props.value])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'pill-tabs', controller: controller, agent: {'actions':{'select':'Switch to a tab: pass its id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="pill-tabs" role="tablist" ref={root}>
      <span data-slot="pill-tabs-hover" aria-hidden="true"></span>
      <span data-slot="pill-tabs-pill" aria-hidden="true"></span>
      {state.items.map((item) => (
        <button key={item.id} type="button" role="tab" data-slot="pill-tabs-tab" data-id={item.id} aria-selected={state.value === item.id ? 'true' : 'false'} onClick={() => controller.select(item.id)}>{item.label}</button>
      ))}
    </div>
  )
}
