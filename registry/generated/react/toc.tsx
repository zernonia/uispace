'use client'
// Generated from registry/toc/toc.spec.mjs: edit the spec, then run `pnpm generate`.
// A table of contents that follows your scroll: the current section lights up and a pill slides behind it.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createToc, type TocEntry } from '@uispace/core/toc'

export interface TocProps {
  items: TocEntry[]
  onNavigate?: (event: { id: string }) => void
  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function Toc(props: TocProps) {
  const [controller] = useState(() => createToc({ items: props.items }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onNavigate: props.onNavigate })
  })
  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'toc', controller: controller, agent: {'actions':{'go':'Scroll to a section: pass its id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="toc" data-us="" ref={root} className={props.className}>
      <div data-slot="toc-content" tabIndex={0}>{props.children}</div>
      <nav aria-label="On this page" data-slot="toc-nav">
        <p data-slot="toc-heading">On this page</p>
        <div data-slot="toc-rail">
          <span data-slot="toc-marker" aria-hidden="true"></span>
          {state.rows.map((row) => (
            <button key={row.id} type="button" data-slot="toc-link" data-id={row.id} aria-current={row.active ? 'location' : undefined} onClick={() => controller.go(row.id)} style={{ '--depth': row.depth } as CSSProperties}>{row.label}</button>
          ))}
        </div>
      </nav>
    </div>
  )
}
