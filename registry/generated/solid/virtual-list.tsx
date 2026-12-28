// Generated from registry/virtual-list/virtual-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Ten thousand rows of any height, scrolling as smoothly as ten: only those near the view are in the page. Jump to any row, load at either end, or follow the newest.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createVirtualList, type VirtualItem } from '@uispace/core/virtual-list'

export interface VirtualListProps {
  items: VirtualItem[]
  estimate?: number
  show?: string
  follow?: boolean
  label?: string
  onEndReached?: (event: { count: number }) => void
  renderItem?: (item: VirtualItem) => JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function VirtualList(props: VirtualListProps) {
  const controller = createVirtualList({
    items: props.items,
    estimate: props.estimate,
    show: props.show,
    follow: props.follow,
    label: props.label,
    onEndReached: (event) => props.onEndReached?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.items, (value) => controller.setItems(value))
  createEffect(() => props.estimate, (value) => controller.setEstimate(value))
  createEffect(() => props.show, (value) => controller.setShow(value))
  createEffect(() => props.follow, (value) => controller.setFollow(value))
  createEffect(() => props.label, (value) => controller.setLabel(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'virtual-list', controller: controller, agent: {'actions':{'jump':'Bring a row into view: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="virtual-list" role="region" tabindex="0" data-us="" ref={root} aria-label={state().label} class={props.class}>
      <div data-slot="virtual-list-rows" role="list" style={{ '--tall': state().height }}>
        <For each={state().rows} keyed={(r: any) => r.id}>
          {(r$: () => any) => (
            <div data-slot="virtual-list-row" role="listitem" data-id={r$().id} aria-setsize={r$().size} aria-posinset={r$().at} style={{ '--y': r$().y }}>
              {props.renderItem ? props.renderItem(r$().item) : (
                <div data-slot="virtual-list-line">
                  <Show when={r$().item.image}>
                    <img alt="" draggable="false" decoding="async" src={r$().item.image ?? ''} />
                  </Show>
                  <div data-slot="virtual-list-words">
                    <span>
                      <b>{r$().item.title ?? ''}</b>
                      <Show when={r$().item.meta}>
                        <small>{r$().item.meta ?? ''}</small>
                      </Show>
                    </span>
                    <Show when={r$().item.text}>
                      <p>{r$().item.text ?? ''}</p>
                    </Show>
                  </div>
                </div>
              )}
            </div>
          )}
        </For>
      </div>
    </div>
  )
}
