'use client'
// Generated from registry/breadcrumb/breadcrumb.spec.mjs: edit the spec, then run `pnpm generate`.
// A trail of links to the current page; long trails fold their middle into an ellipsis.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createBreadcrumb, type Crumb } from '@uispace/core/breadcrumb'

export interface BreadcrumbProps {
  items: Crumb[]
  max?: number

  /** Added to the root element's classes. */
  className?: string
}

export function Breadcrumb(props: BreadcrumbProps) {
  const [controller] = useState(() => createBreadcrumb({ items: props.items, max: props.max }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['nav']>(null)

  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => controller.setMax(props.max), [controller, props.max])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'breadcrumb', controller: controller, agent: {'actions':{'expand':'Show the folded middle of the trail.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <nav aria-label="Breadcrumb" data-slot="breadcrumb-nav" data-us="" ref={root} className={props.className}>
      <ol data-slot="breadcrumb">
        {state.entries.map((crumb) => (
          <li key={crumb.id} data-slot="breadcrumb-item">
            {crumb.ellipsis ? (
              <button type="button" data-slot="breadcrumb-ellipsis" aria-label="Show the full path" onClick={() => controller.expand()}>…</button>
            ) : (
              <>
                {crumb.current ? (
                  <span aria-current="page" data-slot="breadcrumb-page">{crumb.label}</span>
                ) : (
                  <a data-slot="breadcrumb-link" href={crumb.href ?? '#'}>{crumb.label}</a>
                )}
              </>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
