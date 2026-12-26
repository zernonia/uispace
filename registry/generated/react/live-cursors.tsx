'use client'
// Generated from registry/live-cursors/live-cursors.spec.mjs: edit the spec, then run `pnpm generate`.
// Live cursors: teammates’ pointers drift over a shared canvas with their names, gliding on springs to wherever they look next; yours gets a label when you move in.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createLiveCursors, type Peer } from '@uispace/core/live-cursors'

export interface LiveCursorsProps {
  peers: Peer[]
  you?: string

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function LiveCursors(props: LiveCursorsProps) {
  const [controller] = useState(() => createLiveCursors({ peers: props.peers, you: props.you }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setPeers(props.peers), [controller, props.peers])
  useEffect(() => controller.setYou(props.you), [controller, props.you])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'live-cursors', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="live-cursors" data-us="" ref={root} className={props.className}>
      <div data-slot="live-cursors-area" data-me={state.me ? '' : undefined}>
        {props.children}
        {state.peers.map((p) => (
          <span key={p.id} data-slot="live-cursors-peer" aria-hidden="true" style={{ '--hue': p.hue } as CSSProperties}><i></i><b>{p.name}</b></span>
        ))}
        <span data-slot="live-cursors-you" aria-hidden="true"><b>{state.you}</b></span>
      </div>
    </div>
  )
}
