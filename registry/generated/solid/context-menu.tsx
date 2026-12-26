// Generated from registry/context-menu/context-menu.spec.mjs: edit the spec, then run `pnpm generate`.
// Right-click, long-press or Shift+F10 on an area for a menu at the pointer; arrows, Enter and Escape work.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createContextMenu, type MenuEntry } from '@uispace/core/context-menu'

export interface ContextMenuProps {
  items?: MenuEntry[]
  onSelect?: (event: { item: MenuEntry }) => void
  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function ContextMenu(props: ContextMenuProps) {
  const controller = createContextMenu({
    items: props.items,
    onSelect: (event) => props.onSelect?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.items, (value) => controller.setItems(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'context-menu', controller: controller, agent: {'actions':{'select':'Choose a menu item: pass its id.','close':'Close the menu.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="context-menu" data-us="" ref={root} class={props.class}>
      <div data-slot="context-menu-target" tabindex="0" aria-haspopup="menu">{props.children}</div>
      <Show when={state().open}>
        <div role="menu" tabindex="-1" data-slot="context-menu-content" style={{ '--menu-x': state().x + 'px', '--menu-y': state().y + 'px' }}>
          <For each={state().rows} keyed={(row: any) => row.id}>
            {(row$: () => any) => (
              <div role="none" data-slot="context-menu-row">
                <Show when={row$().separator} fallback={<button type="button" role="menuitem" tabindex="-1" data-slot="context-menu-item" data-highlighted={row$().highlighted ? '' : undefined} data-danger={row$().danger ? '' : undefined} disabled={row$().disabled} onClick={() => controller.select(row$().id)} onPointerEnter={() => controller.hover(row$().id)}>
                  <span>{row$().label ?? ''}</span>
                  <Show when={row$().shortcut}>
                    <kbd data-slot="context-menu-shortcut">{row$().shortcut ?? ''}</kbd>
                  </Show>
                </button>}>
                  <div role="separator" data-slot="context-menu-separator"></div>
                </Show>
              </div>
            )}
          </For>
        </div>
      </Show>
    </div>
  )
}
