// Generated from registry/pill-tabs/pill-tabs.spec.mjs: edit the spec, then run `pnpm generate`.
// Tabs with a raised pill that springs to the chosen one, and a faint pill that follows the pointer.
import { createEffect, createSignal, For, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createPillTabs, type PillTab } from '@uispace/core/pill-tabs'

export interface PillTabsProps {
  items: PillTab[]
  value?: string
  onChange?: (event: { item: PillTab }) => void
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
    <div data-slot="pill-tabs" role="tablist" ref={root}>
      <span data-slot="pill-tabs-hover" aria-hidden="true"></span>
      <span data-slot="pill-tabs-pill" aria-hidden="true"></span>
      <For each={state().items} keyed={(item: any) => item.id}>
        {(item$: () => any) => (
          <button type="button" role="tab" data-slot="pill-tabs-tab" data-id={item$().id} aria-selected={state().value === item$().id ? 'true' : 'false'} onClick={() => controller.select(item$().id)}>{item$().label}</button>
        )}
      </For>
    </div>
  )
}
