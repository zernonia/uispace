// Generated from registry/card/card.spec.mjs: edit the spec, then run `pnpm generate`.
// A surface with a header (title, description, action), content and a footer.
import { createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createCard } from '@uispace/core/card'

export interface CardProps {

  title?: JSX.Element
  description?: JSX.Element
  action?: JSX.Element
  children?: JSX.Element
  footer?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function Card(props: CardProps) {
  const controller = createCard({
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'card', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="card" data-us="" ref={root} class={props.class}>
      <div data-slot="card-header">
        <div data-slot="card-title">{props.title}</div>
        <div data-slot="card-description">{props.description}</div>
        <div data-slot="card-action">{props.action}</div>
      </div>
      <div data-slot="card-content">{props.children}</div>
      <div data-slot="card-footer">{props.footer}</div>
    </div>
  )
}
