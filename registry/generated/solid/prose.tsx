// Generated from registry/prose/prose.spec.mjs: edit the spec, then run `pnpm generate`.
// Readable typography for rich text you don't control: headings, lists, quotes, code and tables.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createProse } from '@uiverse/core/prose'

export interface ProseProps {

  children?: JSX.Element
}

export function Prose(props: ProseProps) {
  const controller = createProse({
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  onSettled(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="prose" ref={root}>{props.children}</div>
  )
}
