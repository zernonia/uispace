'use client'
// Generated from registry/pill-tabs/pill-tabs.spec.mjs: edit the spec, then run `pnpm generate`.
// Tabs with a raised pill that springs to the chosen one, and a faint pill that follows the pointer.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createPillTabs, type PillTab } from '@uispace/core/pill-tabs'

import { Tabs, TabsList, TabsTab } from '@ui-sdk/react/tabs'

export interface PillTabsProps {
  items: PillTab[]
  value?: string
  onChange?: (event: { item: PillTab }) => void

  /** Added to the root element's classes. */
  className?: string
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
    <div data-slot="pill-tabs" data-us="" ref={root} className={props.className}>
      <span data-slot="pill-tabs-hover" aria-hidden="true"></span>
      <span data-slot="pill-tabs-pill" aria-hidden="true"></span>
      <Tabs data-part="pill-tabs-root" value={state.value} onValueChange={($value: any) => controller.select($value)}>
        <TabsList data-part="pill-tabs-list">
          {state.items.map((item) => (
            <TabsTab key={item.id} data-part="pill-tabs-tab" data-id={item.id} value={item.id}>{item.label}</TabsTab>
          ))}
        </TabsList>
      </Tabs>
    </div>
  )
}
