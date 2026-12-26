// Generated from registry/scramble-text/scramble-text.spec.mjs: edit the spec, then run `pnpm generate`.
// Letters churn through random glyphs and settle into the text, on show, on change and on hover.
import { createEffect, createSignal, For, onSettled } from 'solid-js'
import { createScrambleText } from '@uispace/core/scramble-text'

export interface ScrambleTextProps {
  text: string

  /** Added to the root element's classes. */
  class?: string
}

export function ScrambleText(props: ScrambleTextProps) {
  const controller = createScrambleText({
    text: props.text,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['span']

  createEffect(() => props.text, (value) => controller.setText(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'scramble-text', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <span data-slot="scramble-text" data-us="" ref={root} class={props.class}>
      <span data-slot="sr-only">{state().text}</span>
      <For each={state().chars} keyed={(char: any) => char.key}>
        {(char$: () => any) => (
          <span data-slot="scramble-text-char" aria-hidden="true" data-settled={char$().settled ? '' : undefined}>{char$().char}</span>
        )}
      </For>
    </span>
  )
}
