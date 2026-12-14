// Generated from registry/pro/orb/orb.spec.mjs: edit the spec, then run `pnpm generate`.
// A glossy, slowly churning sphere that turns to face the pointer.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createOrb } from '@uispace/pro/orb'

export interface OrbProps {
  color?: string

  children?: JSX.Element
}

export function Orb(props: OrbProps) {
  const controller = createOrb({
    color: props.color,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.color, (value) => controller.setColor(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'orb', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="orb" ref={root}>
      <canvas data-slot="orb-canvas" aria-hidden="true"></canvas>
      <div data-slot="orb-content">{props.children}</div>
    </div>
  )
}
