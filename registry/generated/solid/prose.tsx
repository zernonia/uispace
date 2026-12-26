// Generated from registry/prose/prose.spec.mjs: edit the spec, then run `pnpm generate`.
// Readable typography for rich text you don't control: headings, lists, quotes, code and tables.
import { createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createProse } from '@uispace/core/prose'

export interface ProseProps {

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function Prose(props: ProseProps) {
  const controller = createProse({
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'prose', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="prose" data-us="" ref={root} class={props.class}>{props.children}</div>
  )
}
