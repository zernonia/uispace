// Generated from registry/aspect-ratio/aspect-ratio.spec.mjs: edit the spec, then run `pnpm generate`.
// Keeps its content at a ratio (16 / 9 by default) at any width.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createAspectRatio } from '@uiverse/core/aspect-ratio'

export interface AspectRatioProps {
  ratio?: number

  children?: JSX.Element
}

export function AspectRatio(props: AspectRatioProps) {
  const controller = createAspectRatio({
    ratio: props.ratio,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.ratio, (value) => controller.setRatio(value))
  onSettled(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="aspect-ratio" ref={root} style={{ '--aspect-ratio': state().ratio ?? 16 / 9 }}>{props.children}</div>
  )
}
