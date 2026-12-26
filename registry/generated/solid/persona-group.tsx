// Generated from registry/persona-group/persona-group.spec.mjs: edit the spec, then run `pnpm generate`.
// A room of personas that pays attention: everyone looks at whoever is speaking, or at the one you point at.
import { createEffect, createSignal, For, onSettled } from 'solid-js'
import { createPersonaGroup, type PersonaPerson } from '@uispace/core/persona-group'

export interface PersonaGroupProps {
  people: PersonaPerson[]
  speaking?: string | null
  label?: string
  onSelect?: (event: { person: PersonaPerson }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function PersonaGroup(props: PersonaGroupProps) {
  const controller = createPersonaGroup({
    people: props.people,
    speaking: props.speaking,
    label: props.label,
    onSelect: (event) => props.onSelect?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['ul']

  createEffect(() => props.people, (value) => controller.setPeople(value))
  createEffect(() => props.speaking, (value) => controller.setSpeaking(value))
  createEffect(() => props.label, (value) => controller.setLabel(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'persona-group', controller: controller, agent: {'actions':[]} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <ul data-slot="persona-group" data-us="" ref={root} aria-label={state().label} class={props.class}>
      <For each={state().items} keyed={(one: any) => one.id}>
        {(one$: () => any) => (
          <li>
            <button type="button" data-slot="persona-group-item" data-id={one$().id} data-speaking={one$().speaking ? '' : undefined} aria-label={one$().says}>
              <span data-slot="persona-group-face">
                <img data-slot="persona-picture" alt="" draggable="false" src={one$().src} />
              </span>
              <span data-slot="persona-group-name">{one$().text}</span>
            </button>
          </li>
        )}
      </For>
    </ul>
  )
}
