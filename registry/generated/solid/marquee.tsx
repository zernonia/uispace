// Generated from registry/marquee/marquee.spec.mjs: edit the spec, then run `pnpm generate`.
// An endless row that drifts sideways and eases to a crawl while hovered.
import { createEffect, createSignal, For, onSettled } from 'solid-js'
import { createMarquee } from '@uispace/core/marquee'

export interface MarqueeProps {
  items: string[]
  speed?: number

  /** Added to the root element's classes. */
  class?: string
}

export function Marquee(props: MarqueeProps) {
  const controller = createMarquee({
    items: props.items,
    speed: props.speed,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.items, (value) => controller.setItems(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'marquee', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="marquee" data-us="" ref={root} class={props.class}>
      <div data-slot="marquee-track">
        <For each={state().loop} keyed={(entry: any) => entry.key}>
          {(entry$: () => any) => (
            <span data-slot="marquee-item" aria-hidden={entry$().copy ? 'true' : undefined}>{entry$().item}</span>
          )}
        </For>
      </div>
    </div>
  )
}
