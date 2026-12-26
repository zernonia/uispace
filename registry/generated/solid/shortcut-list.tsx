// Generated from registry/shortcut-list/shortcut-list.spec.mjs: edit the spec, then run `pnpm generate`.
// A keyboard shortcut sheet in groups, filtered as you type with the matching words marked.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createShortcutList, type ShortcutGroup } from '@uispace/core/shortcut-list'

export interface ShortcutListProps {
  groups: ShortcutGroup[]
  placeholder?: string

  /** Added to the root element's classes. */
  class?: string
}

export function ShortcutList(props: ShortcutListProps) {
  const controller = createShortcutList({
    groups: props.groups,
    placeholder: props.placeholder,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.groups, (value) => controller.setGroups(value))
  createEffect(() => props.placeholder, (value) => controller.setPlaceholder(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'shortcut-list', controller: controller, agent: {'actions':{'search':'Filter the shortcuts: pass the search text.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="shortcut-list" data-us="" ref={root} class={props.class}>
      <input type="search" data-slot="shortcut-list-search" placeholder={state().placeholder} aria-label={state().placeholder} />
      <For each={state().groups} keyed={(g: any) => g.id}>
        {(g$: () => any) => (
          <section data-slot="shortcut-list-group">
            <h3>{g$().label}</h3>
            <ul>
              <For each={g$().items} keyed={(it: any) => it.id}>
                {(it$: () => any) => (
                  <li data-slot="shortcut-list-item" style={{ '--i': it$().i }}>
                    <span>{it$().before}<mark>{it$().hit}</mark>{it$().after}</span>
                    <span data-slot="shortcut-list-keys">
                      <For each={it$().keys} keyed={(k: any) => k.id}>
                        {(k$: () => any) => (
                          <kbd data-slot="kbd">{k$().k}</kbd>
                        )}
                      </For>
                    </span>
                  </li>
                )}
              </For>
            </ul>
          </section>
        )}
      </For>
      <Show when={state().none}>
        <p data-slot="shortcut-list-empty">No shortcut matches “{state().q}”.</p>
      </Show>
    </div>
  )
}
