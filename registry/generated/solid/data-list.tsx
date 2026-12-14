// Generated from registry/data-list/data-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Label and value pairs for details panels, with a copy button on values marked copyable.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createDataList, type DataEntry } from '@uispace/core/data-list'

export interface DataListProps {
  items: DataEntry[]
  orientation?: 'horizontal' | 'vertical'
}

export function DataList(props: DataListProps) {
  const controller = createDataList({
    items: props.items,
    orientation: props.orientation,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['dl']

  createEffect(() => props.items, (value) => controller.setItems(value))
  createEffect(() => props.orientation, (value) => controller.setOrientation(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'data-list', controller: controller, agent: {'actions':{'copy':'Copy a value: pass the row id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <dl data-slot="data-list" ref={root} data-orientation={state().orientation}>
      <For each={state().rows} keyed={(row: any) => row.id}>
        {(row$: () => any) => (
          <div data-slot="data-list-item">
            <dt data-slot="data-list-label">{row$().label}</dt>
            <dd data-slot="data-list-value">
              <span>{row$().value}</span>
              <Show when={row$().copyable}>
                <button type="button" data-slot="data-list-copy" aria-label={row$().copied ? 'Copied' : 'Copy ' + row$().label} data-copied={row$().copied ? '' : undefined} onClick={() => controller.copy(row$().id)}><span data-slot="clipboard-icon" aria-hidden="true"></span></button>
              </Show>
            </dd>
          </div>
        )}
      </For>
    </dl>
  )
}
