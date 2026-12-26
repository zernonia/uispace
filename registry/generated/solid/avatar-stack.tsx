// Generated from registry/avatar-stack/avatar-stack.spec.mjs: edit the spec, then run `pnpm generate`.
// Overlapping avatars that fan out on hover, with a count for the rest.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createAvatarStack, type Avatar } from '@uispace/core/avatar-stack'

export interface AvatarStackProps {
  items: Avatar[]
  max?: number

  /** Added to the root element's classes. */
  class?: string
}

export function AvatarStack(props: AvatarStackProps) {
  const controller = createAvatarStack({
    items: props.items,
    max: props.max,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.items, (value) => controller.setItems(value))
  createEffect(() => props.max, (value) => controller.setMax(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'avatar-stack', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="avatar-stack" data-us="" ref={root} class={props.class}>
      <For each={state().shown} keyed={(person: any) => person.id}>
        {(person$: () => any) => (
          <span data-slot="avatar-stack-item" role="img" title={person$().name} aria-label={person$().name} style={{ '--avatar-color': person$().color }}>
            <Show when={person$().src}>
              <img data-slot="avatar-stack-image" alt="" draggable="false" decoding="async" src={person$().src} />
            </Show>
            {person$().initials}
          </span>
        )}
      </For>
      <Show when={state().more > 0}>
        <span data-slot="avatar-stack-more">{state().moreLabel}</span>
      </Show>
    </div>
  )
}
