// Generated from registry/typewriter/typewriter.spec.mjs: edit the spec, then run `pnpm generate`.
// Types a phrase, pauses, deletes it and types the next, with a blinking caret.
import { createEffect, createSignal, onSettled } from 'solid-js'
import { createTypewriter } from '@uispace/core/typewriter'

export interface TypewriterProps {
  words: string[]

  /** Added to the root element's classes. */
  class?: string
}

export function Typewriter(props: TypewriterProps) {
  const controller = createTypewriter({
    words: props.words,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['span']

  createEffect(() => props.words, (value) => controller.setWords(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'typewriter', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <span data-slot="typewriter" data-us="" ref={root} data-typing={state().typing ? '' : undefined} class={props.class}>
      <span data-slot="typewriter-text">{state().text}</span>
      <span data-slot="typewriter-caret" aria-hidden="true"></span>
    </span>
  )
}
