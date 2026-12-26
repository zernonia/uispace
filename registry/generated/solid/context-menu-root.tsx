// Generated from registry/context-menu/context-menu.spec.mjs: edit the spec, then run `pnpm generate`.
// The context menu as parts: holds the menu, and reports the item picked (`select`). Put a Target and a Content inside.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createContextMenu, type MenuEntry } from '@uispace/core/context-menu'
import { ContextMenuContext } from './context-menu-context'

export interface ContextMenuRootProps {
  items?: MenuEntry[]
  onSelect?: (event: { item: MenuEntry }) => void
  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function ContextMenuRoot(props: ContextMenuRootProps) {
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
    <ContextMenuContext value={{ controller, state }}>
      <div data-slot="context-menu" data-us="" ref={root} class={props.class}>{props.children}</div>
    </ContextMenuContext>
  )
}
