'use client'
// Generated from registry/dynamic-island/dynamic-island.spec.mjs: edit the spec, then run `pnpm generate`.
// A pill at the top of the screen that grows to hold what is happening, a call, a timer or a song, and springs back when it is over.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createDynamicIsland, type IslandActivity } from '@uispace/core/dynamic-island'

export interface DynamicIslandProps {
  activity?: IslandActivity | null
  expanded?: boolean
  label?: string
  onExpandedChange?: (event: { expanded: boolean }) => void
  onAction?: (event: { id: string; activity: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function DynamicIsland(props: DynamicIslandProps) {
  const [controller] = useState(() => createDynamicIsland({ activity: props.activity, expanded: props.expanded, label: props.label }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onExpandedChange: props.onExpandedChange, onAction: props.onAction })
  })
  useEffect(() => controller.setActivity(props.activity), [controller, props.activity])
  useEffect(() => controller.setExpanded(props.expanded), [controller, props.expanded])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'dynamic-island', controller: controller, agent: {'actions':{'toggle':'Open it, or fold it back to a pill.','act':'Press one of its buttons: pass the button id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="dynamic-island" role="region" data-us="" ref={root} aria-label={state.label} className={props.className}>
      <div data-slot="dynamic-island-shell" data-open={state.open ? '' : undefined} data-kind={state.kind}>
        {state.faces.map((f) => (
          <div key={f.id} data-slot="dynamic-island-face" data-face={state.open ? 'full' : state.has ? 'small' : 'rest'}>
            {state.has ? (
              <button type="button" data-slot="dynamic-island-toggle" aria-expanded={state.open ? 'true' : 'false'} onClick={() => controller.toggle()}>
                {state.image ? (
                  <img alt="" decoding="async" src={state.image} />
                ) : (
                  <i data-slot="dynamic-island-icon" aria-hidden="true"></i>
                )}
                <span data-slot="dynamic-island-words">
                  <b>{state.title}</b>
                  {state.text ? (
                    <small>{state.text}</small>
                  ) : null}
                </span>
                {state.value ? (
                  <span data-slot="dynamic-island-value">{state.value}</span>
                ) : null}
                {state.kind === 'music' ? (
                  <span data-slot="dynamic-island-beat" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
                ) : null}
              </button>
            ) : null}
            {state.open ? (
              <div data-slot="dynamic-island-more">
                {state.hasBar ? (
                  <span data-slot="dynamic-island-bar" aria-hidden="true" style={{ '--part': state.part } as CSSProperties}><i></i></span>
                ) : null}
                <div data-slot="dynamic-island-actions">
                  {state.actions.map((a) => (
                    <button key={a.id} type="button" data-tone={a.tone} onClick={() => controller.act(a.id)}>{a.label}</button>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  )
}
