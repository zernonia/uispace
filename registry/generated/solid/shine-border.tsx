// Generated from registry/shine-border/shine-border.spec.mjs: edit the spec, then run `pnpm generate`.
// A light that runs around the border of whatever is inside.
import { createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createShineBorder } from '@uispace/core/shine-border'

export interface ShineBorderProps {

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function ShineBorder(props: ShineBorderProps) {
  const controller = createShineBorder({
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'shine-border', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="shine-border" data-us="" ref={root} class={props.class}>
      <div data-slot="shine-border-content">{props.children}</div>
    </div>
  )
}
