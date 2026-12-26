// Generated from registry/pro/particle-text/particle-text.spec.mjs: edit the spec, then run `pnpm generate`.
// A word drawn in WebGL particles that spring into place, scatter from the pointer, and fly into the next word when the text changes.
import { createEffect, createSignal, onSettled } from 'solid-js'
import { createParticleText } from '@uispace/pro/particle-text'

export interface ParticleTextProps {
  text: string
  color?: string

  /** Added to the root element's classes. */
  class?: string
}

export function ParticleText(props: ParticleTextProps) {
  const controller = createParticleText({
    text: props.text,
    color: props.color,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.text, (value) => controller.setText(value))
  createEffect(() => props.color, (value) => controller.setColor(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'particle-text', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="particle-text" role="img" data-us="" ref={root} aria-label={state().text} class={props.class}>
      <canvas data-slot="particle-text-canvas" aria-hidden="true"></canvas>
    </div>
  )
}
