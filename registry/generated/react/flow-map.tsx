'use client'
// Generated from registry/flow-map/flow-map.spec.mjs: edit the spec, then run `pnpm generate`.
// Places on a world map joined by arcs as thick as their flow, each with a light running along it: pointing at a place lights its routes and totals them, pointing at an arc shows its value.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createFlowMap, type MapPoint, type MapFlow, type GeoInput, type MapProjection } from '@uispace/maps/flow-map'

export interface FlowMapProps {
  geo: GeoInput
  points: MapPoint[]
  flows: MapFlow[]
  object?: string
  projection?: MapProjection
  label?: string
  format?: Intl.NumberFormatOptions

  /** Added to the root element's classes. */
  className?: string
}

export function FlowMap(props: FlowMapProps) {
  const [controller] = useState(() => createFlowMap({ geo: props.geo, points: props.points, flows: props.flows, object: props.object, projection: props.projection, label: props.label, format: props.format }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['figure']>(null)

  useEffect(() => controller.setGeo(props.geo), [controller, props.geo])
  useEffect(() => controller.setPoints(props.points), [controller, props.points])
  useEffect(() => controller.setFlows(props.flows), [controller, props.flows])
  useEffect(() => controller.setObject(props.object), [controller, props.object])
  useEffect(() => controller.setProjection(props.projection), [controller, props.projection])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => controller.setFormat(props.format), [controller, props.format])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'flow-map', controller: controller, agent: {'actions':{'highlight':'Light one flow by its index; -1 clears it.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <figure data-slot="flow-map" data-us="" ref={root} data-shown={state.shown ? '' : undefined} className={props.className}>
      <div data-slot="flow-map-plot" tabIndex={0} role="application" aria-roledescription="map" aria-label={state.summary} style={{ '--ratio': state.ratio } as CSSProperties}>
        <svg data-slot="flow-map-svg" aria-hidden="true" viewBox={state.box}>
          <g data-slot="flow-map-land">
            {state.land.map((l) => (
              <path key={l.id} d={l.d}></path>
            ))}
          </g>
          {state.arcs.map((a) => (
            <g key={a.id} data-slot="flow-map-arc" data-index={a.index} data-lit={a.lit ? '' : undefined} data-dim={a.dim ? '' : undefined} style={{ '--w': a.width, '--speed': a.speed, '--delay': a.delay } as CSSProperties}>
              <path data-slot="flow-map-hit" d={a.d}></path>
              <path data-slot="flow-map-line" pathLength="100" d={a.d}></path>
              <path data-slot="flow-map-light" pathLength="100" d={a.d}></path>
            </g>
          ))}
          {state.places.map((p) => (
            <g key={p.id} data-slot="flow-map-place" data-index={p.index} data-active={p.active ? '' : undefined} data-dim={p.dim ? '' : undefined}>
              <circle data-slot="flow-map-ring" cx={p.x} cy={p.y} r={p.r}></circle>
              <circle data-slot="flow-map-dot" cx={p.x} cy={p.y} r={p.r}></circle>
              <text data-slot="flow-map-label" x={p.lx} y={p.y} textAnchor={p.anchor}>{p.label}</text>
            </g>
          ))}
        </svg>
        {state.tip ? (
          <div data-slot="flow-map-tip" aria-hidden="true" data-below={state.tip?.below ? '' : undefined} style={{ '--x': state.tip?.x ?? '0%', '--y': state.tip?.y ?? '0%' } as CSSProperties}>
            <small>{state.tip?.label ?? ''}</small>
            <b>{state.tip?.value ?? ''}</b>
            <span>{state.tip?.note ?? ''}</span>
          </div>
        ) : null}
      </div>
    </figure>
  )
}
