// Generated from registry/item/item.spec.mjs: edit the spec, then run `pnpm generate`.
// A row with media, a title and description, and actions, for lists, settings and results.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createItem } from '@uispace/core/item'

export interface ItemProps {
  variant?: 'default' | 'outline' | 'muted'

  media?: JSX.Element
  title?: JSX.Element
  children?: JSX.Element
  actions?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function Item(props: ItemProps) {
  const controller = createItem({
    variant: props.variant,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.variant, (value) => controller.setVariant(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'item', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="item" data-us="" ref={root} data-variant={state().variant ?? 'outline'} class={props.class}>
      <div data-slot="item-media">{props.media}</div>
      <div data-slot="item-content">
        <div data-slot="item-title">{props.title}</div>
        <div data-slot="item-description">{props.children}</div>
      </div>
      <div data-slot="item-actions">{props.actions}</div>
    </div>
  )
}
