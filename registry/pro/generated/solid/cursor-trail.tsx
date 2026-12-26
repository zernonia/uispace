// Generated from registry/pro/cursor-trail/cursor-trail.spec.mjs: edit the spec, then run `pnpm generate`.
// A glowing ribbon of light that follows the pointer and fades behind it.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createCursorTrail } from '@uispace/pro/cursor-trail'

export interface CursorTrailProps {
  color?: string

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function CursorTrail(props: CursorTrailProps) {
  const controller = createCursorTrail({
    color: props.color,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.color, (value) => controller.setColor(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'cursor-trail', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="cursor-trail" data-us="" ref={root} class={props.class}>
      <canvas data-slot="cursor-trail-canvas" aria-hidden="true"></canvas>
      <div data-slot="cursor-trail-content">{props.children}</div>
    </div>
  )
}
