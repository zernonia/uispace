'use client'
// Generated from registry/data-list/data-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Label and value pairs for details panels, with a copy button on values marked copyable.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createDataList, type DataEntry } from '@uispace/core/data-list'

export interface DataListProps {
  items: DataEntry[]
  orientation?: 'horizontal' | 'vertical'

  /** Added to the root element's classes. */
  className?: string
}

export function DataList(props: DataListProps) {
  const [controller] = useState(() => createDataList({ items: props.items, orientation: props.orientation }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['dl']>(null)

  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => controller.setOrientation(props.orientation), [controller, props.orientation])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'data-list', controller: controller, agent: {'actions':{'copy':'Copy a value: pass the row id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <dl data-slot="data-list" data-us="" ref={root} data-orientation={state.orientation} className={props.className}>
      {state.rows.map((row) => (
        <div key={row.id} data-slot="data-list-item">
          <dt data-slot="data-list-label">{row.label}</dt>
          <dd data-slot="data-list-value" data-tone={row.tone}>
            <span>{row.value}</span>
            {row.copyable ? (
              <button type="button" data-slot="data-list-copy" aria-label={row.copied ? 'Copied' : 'Copy ' + row.label} data-copied={row.copied ? '' : undefined} onClick={() => controller.copy(row.id)}><span data-slot="clipboard-icon" aria-hidden="true"></span></button>
            ) : null}
          </dd>
        </div>
      ))}
    </dl>
  )
}
