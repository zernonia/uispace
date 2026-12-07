// Generated from registry/shine-border/shine-border.spec.mjs: edit the spec, then run `pnpm generate`.
// A light that runs around the border of whatever is inside.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createShineBorder } from '@uiverse/core/shine-border'

export interface ShineBorderProps {

  children?: JSX.Element
}

export function ShineBorder(props: ShineBorderProps) {
  const controller = createShineBorder({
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
    <div data-slot="shine-border" ref={root}>
      <div data-slot="shine-border-content">{props.children}</div>
    </div>
  )
}
