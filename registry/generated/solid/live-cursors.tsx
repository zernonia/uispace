// Generated from registry/live-cursors/live-cursors.spec.mjs: edit the spec, then run `pnpm generate`.
// Live cursors: teammates’ pointers drift over a shared canvas with their names, gliding on springs to wherever they look next; yours gets a label when you move in.
import { createEffect, createSignal, For, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createLiveCursors, type Peer } from '@uispace/core/live-cursors'

export interface LiveCursorsProps {
  peers: Peer[]
  you?: string

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function LiveCursors(props: LiveCursorsProps) {
  const controller = createLiveCursors({
    peers: props.peers,
    you: props.you,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.peers, (value) => controller.setPeers(value))
  createEffect(() => props.you, (value) => controller.setYou(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'live-cursors', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="live-cursors" data-us="" ref={root} class={props.class}>
      <div data-slot="live-cursors-area" data-me={state().me ? '' : undefined}>
        {props.children}
        <For each={state().peers} keyed={(p: any) => p.id}>
          {(p$: () => any) => (
            <span data-slot="live-cursors-peer" aria-hidden="true" style={{ '--hue': p$().hue }}><i></i><b>{p$().name}</b></span>
          )}
        </For>
        <span data-slot="live-cursors-you" aria-hidden="true"><b>{state().you}</b></span>
      </div>
    </div>
  )
}
