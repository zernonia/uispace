'use client'
// Generated from registry/virtual-list/virtual-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Ten thousand rows of any height, scrolling as smoothly as ten: only those near the view are in the page. Jump to any row, load at either end, or follow the newest.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createVirtualList, type VirtualItem } from '@uispace/core/virtual-list'

export interface VirtualListProps {
  items: VirtualItem[]
  estimate?: number
  show?: string
  follow?: boolean
  label?: string
  onEndReached?: (event: { count: number }) => void
  renderItem?: (item: VirtualItem) => ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function VirtualList(props: VirtualListProps) {
  const [controller] = useState(() => createVirtualList({ items: props.items, estimate: props.estimate, show: props.show, follow: props.follow, label: props.label }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onEndReached: props.onEndReached })
  })
  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => controller.setEstimate(props.estimate), [controller, props.estimate])
  useEffect(() => controller.setShow(props.show), [controller, props.show])
  useEffect(() => controller.setFollow(props.follow), [controller, props.follow])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'virtual-list', controller: controller, agent: {'actions':{'jump':'Bring a row into view: pass its id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="virtual-list" role="region" tabIndex={0} data-us="" ref={root} aria-label={state.label} className={props.className}>
      <div data-slot="virtual-list-rows" role="list" style={{ '--tall': state.height } as CSSProperties}>
        {state.rows.map((r) => (
          <div key={r.id} data-slot="virtual-list-row" role="listitem" data-id={r.id} aria-setsize={r.size} aria-posinset={r.at} style={{ '--y': r.y } as CSSProperties}>
            {props.renderItem ? props.renderItem(r.item) : (
              <div data-slot="virtual-list-line">
                {r.item.image ? (
                  <img alt="" draggable="false" decoding="async" src={r.item.image ?? ''} />
                ) : null}
                <div data-slot="virtual-list-words">
                  <span>
                    <b>{r.item.title ?? ''}</b>
                    {r.item.meta ? (
                      <small>{r.item.meta ?? ''}</small>
                    ) : null}
                  </span>
                  {r.item.text ? (
                    <p>{r.item.text ?? ''}</p>
                  ) : null}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
