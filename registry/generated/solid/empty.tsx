// Generated from registry/empty/empty.spec.mjs: edit the spec, then run `pnpm generate`.
// The state shown when there is nothing yet: an icon, a title, a line and actions.
import { createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createEmpty } from '@uispace/core/empty'

export interface EmptyProps {

  icon?: JSX.Element
  title?: JSX.Element
  children?: JSX.Element
  actions?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function Empty(props: EmptyProps) {
  const controller = createEmpty({
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'empty', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="empty" data-us="" ref={root} class={props.class}>
      <div data-slot="empty-media" aria-hidden="true">{props.icon}</div>
      <div data-slot="empty-title">{props.title}</div>
      <div data-slot="empty-description">{props.children}</div>
      <div data-slot="empty-actions">{props.actions}</div>
    </div>
  )
}
