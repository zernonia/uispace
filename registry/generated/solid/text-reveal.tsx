// Generated from registry/text-reveal/text-reveal.spec.mjs: edit the spec, then run `pnpm generate`.
// Text that rises into place word by word (or letter by letter) when it scrolls into view, and again when it changes.
import { createEffect, createSignal, For, onSettled } from 'solid-js'
import { createTextReveal } from '@uispace/core/text-reveal'

export interface TextRevealProps {
  text: string
  by?: 'word' | 'letter'

  /** Added to the root element's classes. */
  class?: string
}

export function TextReveal(props: TextRevealProps) {
  const controller = createTextReveal({
    text: props.text,
    by: props.by,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['span']

  createEffect(() => props.text, (value) => controller.setText(value))
  createEffect(() => props.by, (value) => controller.setBy(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'text-reveal', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <span data-slot="text-reveal" data-us="" ref={root} class={props.class}>
      <span data-slot="sr-only">{state().text}</span>
      <For each={state().parts} keyed={(part: any) => part.key}>
        {(part$: () => any) => (
          <span data-slot="text-reveal-part" aria-hidden="true" data-space={part$().space ? '' : undefined} style={{ '--i': part$().index }}>{part$().text}</span>
        )}
      </For>
    </span>
  )
}
