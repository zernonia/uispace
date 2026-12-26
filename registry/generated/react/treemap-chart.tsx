'use client'
// Generated from registry/treemap-chart/treemap-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Rectangles sized by value in a squarified layout: a tile with children opens into them as the tiles fly to their new places, a breadcrumb leads back up, and the tile under the pointer shows its share.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createTreemapChart, type TreemapNode } from '@uispace/core/treemap-chart'

export interface TreemapChartProps {
  data: TreemapNode[]
  label?: string
  format?: Intl.NumberFormatOptions

  /** Added to the root element's classes. */
  className?: string
}

export function TreemapChart(props: TreemapChartProps) {
  const [controller] = useState(() => createTreemapChart({ data: props.data, label: props.label, format: props.format }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['figure']>(null)

  useEffect(() => controller.setData(props.data), [controller, props.data])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => controller.setFormat(props.format), [controller, props.format])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'treemap-chart', controller: controller, agent: {'actions':{'open':'Open a tile that has children by its index.','up':'Go back up to a depth; 0 is the root.','highlight':'Light one tile by its index; -1 clears it.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <figure data-slot="treemap-chart" data-us="" ref={root} data-shown={state.shown ? '' : undefined} className={props.className}>
      <nav data-slot="treemap-chart-crumbs" aria-label="Level">
        {state.crumbs.map((c) => (
          <button key={c.id} type="button" data-slot="treemap-chart-crumb" aria-current={c.last ? 'true' : undefined} disabled={c.last} onClick={() => controller.up(c.depth)}>{c.label}</button>
        ))}
        <span data-slot="treemap-chart-total">{state.total}</span>
      </nav>
      <div data-slot="treemap-chart-plot" tabIndex={0} role="group" aria-label={state.summary} data-depth={state.depth}>
        <div data-slot="treemap-chart-tiles">
          {state.tiles.map((t) => (
            <button key={t.id} type="button" tabIndex={-1} data-slot="treemap-chart-tile" data-size={t.size} data-open={t.open ? '' : undefined} data-active={t.active ? '' : undefined} data-dim={t.dim ? '' : undefined} onClick={() => controller.open(t.index)} style={{ '--x': t.x, '--y': t.y, '--w': t.w, '--h': t.h, '--c': t.color, '--i': t.index } as CSSProperties}>
              <b aria-hidden="true">{t.label}</b>
              <span data-slot="treemap-chart-value" aria-hidden="true">{t.value}</span>
              {t.count ? (
                <span data-slot="treemap-chart-count" aria-hidden="true">{t.count}</span>
              ) : null}
              <span data-slot="sr-only">{t.aria}</span>
            </button>
          ))}
        </div>
        {state.tip ? (
          <div data-slot="treemap-chart-tip" aria-hidden="true" style={{ '--x': state.tip?.x ?? '0%', '--y': state.tip?.y ?? '0%' } as CSSProperties}>
            <small>{state.tip?.label ?? ''}</small>
            <b>{state.tip?.value ?? ''}</b>
            <span>{(state.tip?.share ?? '') + ' of this level'}</span>
          </div>
        ) : null}
      </div>
    </figure>
  )
}
