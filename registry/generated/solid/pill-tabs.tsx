// Generated from registry/pill-tabs/pill-tabs.spec.mjs: edit the spec, then run `pnpm generate`.
// Tabs with a raised pill that springs to the chosen one, and a faint pill that follows the pointer.
import { createEffect, createSignal, For, onSettled } from 'solid-js'
import { createPillTabs, type PillTab } from '@uispace/core/pill-tabs'

import { Tabs, TabsList, TabsTab } from '@ui-sdk/solid/tabs'

export interface PillTabsProps {
  items: PillTab[]
  value?: string
  onChange?: (event: { item: PillTab }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function PillTabs(props: PillTabsProps) {
  const controller = createPillTabs({
    items: props.items,
    value: props.value,
    onChange: (event) => props.onChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.items, (value) => controller.setItems(value))
  createEffect(() => props.value, (value) => controller.setValue(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'pill-tabs', controller: controller, agent: {'actions':{'select':'Switch to a tab: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="pill-tabs" data-us="" ref={root} class={props.class}>
      <span data-slot="pill-tabs-hover" aria-hidden="true"></span>
      <span data-slot="pill-tabs-pill" aria-hidden="true"></span>
      <Tabs data-part="pill-tabs-root" value={state().value} onValueChange={($value: any) => controller.select($value)}>
        <TabsList data-part="pill-tabs-list">
          <For each={state().items} keyed={(item: any) => item.id}>
            {(item$: () => any) => (
              <TabsTab data-part="pill-tabs-tab" data-id={item$().id} value={item$().id}>{item$().label}</TabsTab>
            )}
          </For>
        </TabsList>
      </Tabs>
    </div>
  )
}
