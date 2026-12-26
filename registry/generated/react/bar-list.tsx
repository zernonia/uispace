'use client'
// Generated from registry/bar-list/bar-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Ranked rows (pages, sources, countries) with a bar behind each label: bars grow in one after another and ease to new widths, with a button for the rest.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createBarList, type BarListItem } from '@uispace/core/bar-list'

export interface BarListProps {
  data: BarListItem[]
  limit?: number
  valueLabel?: string
  format?: Intl.NumberFormatOptions

  /** Added to the root element's classes. */
  className?: string
}

export function BarList(props: BarListProps) {
  const [controller] = useState(() => createBarList({ data: props.data, limit: props.limit, valueLabel: props.valueLabel, format: props.format }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['figure']>(null)

  useEffect(() => controller.setData(props.data), [controller, props.data])
  useEffect(() => controller.setLimit(props.limit), [controller, props.limit])
  useEffect(() => controller.setValueLabel(props.valueLabel), [controller, props.valueLabel])
  useEffect(() => controller.setFormat(props.format), [controller, props.format])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'bar-list', controller: controller, agent: {'actions':{'showAll':'Show the rows that are folded away.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <figure data-slot="bar-list" data-us="" ref={root} className={props.className}>
      <ol data-slot="bar-list-rows" aria-label={'Ranked by ' + state.valueLabel}>
        {state.rows.map((r) => (
          <li key={r.id} data-slot="bar-list-row" style={{ '--w': r.width, '--i': r.index } as CSSProperties}>
            <span data-slot="bar-list-bar" aria-hidden="true"></span>
            <span data-slot="bar-list-label">
              {r.label}
              {r.detail ? (
                <small>{r.detail}</small>
              ) : null}
            </span>
            <span data-slot="bar-list-value">{r.value}<small>{r.share}</small></span>
          </li>
        ))}
      </ol>
      {state.more ? (
        <button type="button" data-slot="bar-list-more" onClick={() => controller.showAll()}>{state.rest}</button>
      ) : null}
    </figure>
  )
}
