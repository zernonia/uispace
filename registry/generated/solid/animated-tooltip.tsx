// Generated from registry/animated-tooltip/animated-tooltip.spec.mjs: edit the spec, then run `pnpm generate`.
// A row of avatars; hovering one springs up a name card that swings with the pointer like it hangs from a thread.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createAnimatedTooltip, type TooltipPerson } from '@uispace/core/animated-tooltip'

export interface AnimatedTooltipProps {
  items: TooltipPerson[]

  /** Added to the root element's classes. */
  class?: string
}

export function AnimatedTooltip(props: AnimatedTooltipProps) {
  const controller = createAnimatedTooltip({
    items: props.items,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.items, (value) => controller.setItems(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'animated-tooltip', controller: controller, agent: {'actions':{'focusItem':'Show the name card of one avatar: pass its id, or null to hide it.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="animated-tooltip" data-us="" ref={root} class={props.class}>
      <For each={state().items} keyed={(person: any) => person.id}>
        {(person$: () => any) => (
          <button type="button" data-slot="animated-tooltip-item" data-id={person$().id} onFocus={() => controller.focusItem(person$().id)} onBlur={() => controller.focusItem(null)} style={{ '--person-color': person$().color }}>
            <Show when={person$().image}>
              <img data-slot="animated-tooltip-image" alt="" draggable="false" decoding="async" src={person$().image} />
            </Show>
            <span aria-hidden="true">{person$().initials}</span>
            <span data-slot="sr-only">{person$().name + ', ' + person$().role}</span>
            <Show when={state().hovered === person$().id}>
              <span data-slot="animated-tooltip-card" role="tooltip"><b>{person$().name}</b><small>{person$().role}</small></span>
            </Show>
          </button>
        )}
      </For>
    </div>
  )
}
