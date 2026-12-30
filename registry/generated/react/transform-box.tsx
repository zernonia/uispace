'use client'
// Generated from registry/transform-box/transform-box.spec.mjs: edit the spec, then run `pnpm generate`.
// Select, move, resize and rotate items on a board, after react-moveable: eight resize handles and a rotate handle, snapping guides to the other items and the board, and a live size and angle badge.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createTransformBox, type BoardItem } from '@uispace/core/transform-box'

export interface TransformBoxProps {
  items: BoardItem[]
  disableSnap?: boolean
  onChange?: (event: { items: BoardItem[] }) => void
  onSelect?: (event: { id: string | null }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function TransformBox(props: TransformBoxProps) {
  const [controller] = useState(() => createTransformBox({ items: props.items, disableSnap: props.disableSnap }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onChange: props.onChange, onSelect: props.onSelect })
  })
  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => controller.setDisableSnap(props.disableSnap), [controller, props.disableSnap])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'transform-box', controller: controller, agent: {'actions':{'select':'Select an item: pass its id, or null for none.','remove':'Delete the selected item.','duplicate':'Copy the selected item and select the copy.','bringToFront':'Bring the selected item in front of the others.'},'confirm':{'remove':'Delete the selected item.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="transform-box" data-us="" ref={root} data-mode={state.mode || undefined} className={props.className}>
      <div data-slot="transform-box-board" tabIndex={-1} role="group" aria-roledescription="design board" aria-label={state.summary}>
        {state.items.map((i) => (
          <div key={i.id} data-slot="transform-box-item" tabIndex={0} role="button" data-id={i.id} data-kind={i.kind} aria-pressed={i.selected ? 'true' : 'false'} aria-label={i.aria} style={{ '--x': i.x, '--y': i.y, '--w': i.w, '--h': i.h, '--rotate': i.rotate, '--c': i.color, '--z': i.z } as CSSProperties}>
            {i.kind === 'image' ? (
              <img alt="" decoding="async" draggable="false" src={i.src} />
            ) : null}
            {i.kind !== 'image' && i.label ? (
              <span data-slot="transform-box-label">{i.label}</span>
            ) : null}
          </div>
        ))}
        {state.guides.map((g) => (
          <i key={g.id} data-slot="transform-box-guide" aria-hidden="true" data-axis={g.axis} style={{ '--at': g.pos, '--from': g.start, '--size': g.size } as CSSProperties}></i>
        ))}
        {state.selection ? (
          <div data-slot="transform-box-frame" aria-hidden="true" style={{ '--x': state.selection?.x ?? '0px', '--y': state.selection?.y ?? '0px', '--w': state.selection?.w ?? '0px', '--h': state.selection?.h ?? '0px', '--rotate': state.selection?.rotate ?? '0deg', '--counter': state.selection?.counter ?? '0deg' } as CSSProperties}>
            <span data-slot="transform-box-rotate"></span>
            {state.handles.map((h) => (
              <span key={h.id} data-slot="transform-box-handle" data-handle={h.id} style={{ '--cursor': h.cursor } as CSSProperties}></span>
            ))}
            {state.badge ? (
              <span data-slot="transform-box-badge">{state.badge}</span>
            ) : null}
          </div>
        ) : null}
      </div>
      {state.hasSelection ? (
        <div data-slot="transform-box-toolbar" role="toolbar" aria-label="Selected item">
          <button type="button" data-slot="transform-box-button" aria-label="Duplicate (D)" title="Duplicate (D)" onClick={() => controller.duplicate()}>
            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
              <path d="M8 8h12v12H8z"></path>
              <path d="M16 8V4H4v12h4"></path>
            </svg>
          </button>
          <button type="button" data-slot="transform-box-button" aria-label="Bring to front" title="Bring to front" onClick={() => controller.bringToFront()}>
            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
              <path d="M4 14h10v6H4z"></path>
              <path d="M10 4h10v10H10z"></path>
            </svg>
          </button>
          <button type="button" data-slot="transform-box-button" aria-label="Delete" title="Delete" data-agent-confirm="Delete the selected item." onClick={() => controller.remove()}>
            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
              <path d="M3 6h18"></path>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path>
              <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>
          </button>
        </div>
      ) : null}
    </div>
  )
}
