'use client'
// Generated from registry/sources/sources.spec.mjs: edit the spec, then run `pnpm generate`.
// The links an AI answer drew on, folded into “Used 4 sources” with a stack of site badges; they slide in when opened.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createSources, type Source } from '@uispace/core/sources'

export interface SourcesProps {
  items: Source[]
  open?: boolean

  /** Added to the root element's classes. */
  className?: string
}

export function Sources(props: SourcesProps) {
  const [controller] = useState(() => createSources({ items: props.items, open: props.open }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => controller.setOpen(props.open), [controller, props.open])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'sources', controller: controller, agent: {'actions':{'toggle':'Unfold the list of sources, or fold it away.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="sources" data-us="" ref={root} data-open={state.open ? '' : undefined} className={props.className}>
      <button type="button" data-slot="sources-trigger" aria-expanded={state.open ? 'true' : 'false'} onClick={() => controller.toggle()}>
        <span data-slot="sources-stack" aria-hidden="true">
          {state.rows.slice(0, 4).map((row) => (
            <i key={row.id} style={{ '--hue': row.hue } as CSSProperties}>{row.initial}</i>
          ))}
        </span>
        <span>{state.label}</span>
        <span data-slot="sources-caret" aria-hidden="true"></span>
      </button>
      <div data-slot="sources-panel">
        <ol data-slot="sources-list">
          {state.rows.map((row) => (
            <li key={row.id} style={{ '--i': row.index } as CSSProperties}>
              <a data-slot="sources-link" target="_blank" rel="noopener" href={row.url}>
                <i aria-hidden="true" style={{ '--hue': row.hue } as CSSProperties}>{row.initial}</i>
                <span><b>{row.title}</b><small>{row.host}</small></span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
