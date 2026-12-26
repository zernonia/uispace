'use client'
// Generated from registry/grid-layout/grid-layout.spec.mjs: edit the spec, then run `pnpm generate`.
// Draggable, resizable tiles on a column grid after react-grid-layout: a placeholder shows where a tile lands, others move aside and float up, and the tile springs into place.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createGridLayout, type GridItem } from '@uispace/core/grid-layout'

export interface GridLayoutProps {
  items: GridItem[]
  cols?: number
  rowHeight?: number
  gap?: number
  onLayoutChange?: (event: { items: GridItem[] }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function GridLayout(props: GridLayoutProps) {
  const [controller] = useState(() => createGridLayout({ items: props.items, cols: props.cols, rowHeight: props.rowHeight, gap: props.gap }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onLayoutChange: props.onLayoutChange })
  })
  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => controller.setCols(props.cols), [controller, props.cols])
  useEffect(() => controller.setRowHeight(props.rowHeight), [controller, props.rowHeight])
  useEffect(() => controller.setGap(props.gap), [controller, props.gap])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'grid-layout', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="grid-layout" data-us="" ref={root} data-dragging={state.dragging || undefined} className={props.className}>
      <div data-slot="grid-layout-board" style={{ '--cols': state.cols, '--col': state.col, '--row': state.row, '--gap': state.gap, '--height': state.height } as CSSProperties}>
        {state.placeholder ? (
          <div data-slot="grid-layout-placeholder" aria-hidden="true" style={{ '--x': state.placeholder?.x ?? '0', '--y': state.placeholder?.y ?? '0', '--w': state.placeholder?.w ?? '1', '--h': state.placeholder?.h ?? '1' } as CSSProperties}></div>
        ) : null}
        {state.tiles.map((t) => (
          <article key={t.id} data-slot="grid-layout-item" tabIndex={0} aria-roledescription="movable tile" data-id={t.id} aria-label={t.aria} data-moving={t.moving ? '' : undefined} data-mode={t.mode || undefined} data-settling={t.settling ? '' : undefined} data-static={t.locked ? '' : undefined} style={{ '--x': t.x, '--y': t.y, '--w': t.w, '--h': t.h, '--dx': t.dx, '--dy': t.dy, '--pw': t.pw, '--ph': t.ph, '--c': t.color, '--i': t.index } as CSSProperties}>
            <header data-slot="grid-layout-handle">
              <span data-slot="grid-layout-grip" aria-hidden="true"></span>
              <b>{t.title}</b>
            </header>
            {t.value ? (
              <strong data-slot="grid-layout-value">{t.value}</strong>
            ) : null}
            {t.description ? (
              <p data-slot="grid-layout-description">{t.description}</p>
            ) : null}
            {!t.locked ? (
              <span data-slot="grid-layout-resize" aria-hidden="true"></span>
            ) : null}
          </article>
        ))}
      </div>
    </div>
  )
}
