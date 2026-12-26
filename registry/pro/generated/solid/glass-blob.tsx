// Generated from registry/pro/glass-blob/glass-blob.spec.mjs: edit the spec, then run `pnpm generate`.
// A liquid glass blob in iridescent colours; it swells toward the pointer and churns while held.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createGlassBlob } from '@uispace/pro/glass-blob'

export interface GlassBlobProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function GlassBlob(props: GlassBlobProps) {
  const controller = createGlassBlob({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'glass-blob', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="glass-blob" data-us="" ref={root} class={props.class}>
      <canvas data-slot="glass-blob-canvas" aria-hidden="true"></canvas>
      <div data-slot="glass-blob-content">{props.children}</div>
    </div>
  )
}
