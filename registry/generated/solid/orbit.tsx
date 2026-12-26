// Generated from registry/orbit/orbit.spec.mjs: edit the spec, then run `pnpm generate`.
// People, logos or tools circling a centre on their rings. They slow to a stop under the pointer, so any of them can be read and pressed.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createOrbit, type OrbitItem } from '@uispace/core/orbit'

export interface OrbitProps {
  items: OrbitItem[]
  seconds?: number
  rings?: number
  label?: string
  onSelect?: (event: { item: OrbitItem }) => void
  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function Orbit(props: OrbitProps) {
  const controller = createOrbit({
    items: props.items,
    seconds: props.seconds,
    rings: props.rings,
    label: props.label,
    onSelect: (event) => props.onSelect?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.items, (value) => controller.setItems(value))
  createEffect(() => props.seconds, (value) => controller.setSeconds(value))
  createEffect(() => props.rings, (value) => controller.setRings(value))
  createEffect(() => props.label, (value) => controller.setLabel(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'orbit', controller: controller, agent: {'actions':{'pick':'Choose one: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="orbit" role="group" data-us="" ref={root} aria-label={state().label} data-reading={state().on ? '' : undefined} class={props.class}>
      <For each={state().rings} keyed={(g: any) => g.id}>
        {(g$: () => any) => (
          <span data-slot="orbit-ring" aria-hidden="true" style={{ '--r': g$().r }}></span>
        )}
      </For>
      <div data-slot="orbit-centre">{props.children}</div>
      <For each={state().items} keyed={(x: any) => x.id}>
        {(x$: () => any) => (
          <button type="button" data-slot="orbit-item" data-id={x$().id} data-on={x$().on ? '' : undefined} aria-label={x$().label} onClick={() => controller.pick(x$().id)} style={{ '--at': x$().at, '--r': x$().r, '--dir': x$().dir, '--i': x$().i, '--tint': x$().color }}>
            <span data-slot="orbit-face">
              <Show when={x$().image} fallback={<i aria-hidden="true">{x$().icon}</i>}>
                <img alt="" draggable="false" decoding="async" src={x$().image} />
              </Show>
            </span>
            <span data-slot="orbit-card" aria-hidden="true">
              <b>{x$().label}</b>
              <Show when={x$().text}>
                <small>{x$().text}</small>
              </Show>
            </span>
          </button>
        )}
      </For>
    </div>
  )
}
