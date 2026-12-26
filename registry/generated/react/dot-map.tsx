'use client'
// Generated from registry/dot-map/dot-map.spec.mjs: edit the spec, then run `pnpm generate`.
// The land as a grid of dots with places glowing on it, each sized by its value and breathing: pointing at one shows its value, the busiest are listed beside the map, and a place that grows flashes.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createDotMap, type MapPoint, type GeoInput, type MapProjection } from '@uispace/maps/dot-map'

export interface DotMapProps {
  geo: GeoInput
  points?: MapPoint[]
  object?: string
  projection?: MapProjection
  spacing?: number
  top?: number
  label?: string
  format?: Intl.NumberFormatOptions

  /** Added to the root element's classes. */
  className?: string
}

export function DotMap(props: DotMapProps) {
  const [controller] = useState(() => createDotMap({ geo: props.geo, points: props.points, object: props.object, projection: props.projection, spacing: props.spacing, top: props.top, label: props.label, format: props.format }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['figure']>(null)

  useEffect(() => controller.setGeo(props.geo), [controller, props.geo])
  useEffect(() => controller.setPoints(props.points), [controller, props.points])
  useEffect(() => controller.setObject(props.object), [controller, props.object])
  useEffect(() => controller.setProjection(props.projection), [controller, props.projection])
  useEffect(() => controller.setSpacing(props.spacing), [controller, props.spacing])
  useEffect(() => controller.setTop(props.top), [controller, props.top])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => controller.setFormat(props.format), [controller, props.format])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'dot-map', controller: controller, agent: {'actions':{'highlight':'Show one place’s value by its index; -1 clears it.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <figure data-slot="dot-map" data-us="" ref={root} data-shown={state.shown ? '' : undefined} className={props.className}>
      <div data-slot="dot-map-plot" tabIndex={0} role="application" aria-roledescription="map" aria-label={state.summary} style={{ '--ratio': state.ratio } as CSSProperties}>
        <svg data-slot="dot-map-svg" aria-hidden="true" viewBox={state.box}>
          <path data-slot="dot-map-dots" d={state.dots}></path>
          {state.places.map((p) => (
            <g key={p.key} data-slot="dot-map-place" data-index={p.index} data-active={p.active ? '' : undefined} data-flash={p.flash ? '' : undefined} style={{ '--delay': p.delay } as CSSProperties}>
              <circle data-slot="dot-map-hit" r="12" cx={p.x} cy={p.y}></circle>
              <circle data-slot="dot-map-ring" cx={p.x} cy={p.y} r={p.r}></circle>
              <circle data-slot="dot-map-dot" cx={p.x} cy={p.y} r={p.r}></circle>
            </g>
          ))}
        </svg>
        {state.tip ? (
          <div data-slot="dot-map-tip" aria-hidden="true" data-below={state.tip?.below ? '' : undefined} style={{ '--x': state.tip?.x ?? '0%', '--y': state.tip?.y ?? '0%' } as CSSProperties}>
            <small>{state.tip?.label ?? ''}</small>
            <b>{state.tip?.value ?? ''}</b>
          </div>
        ) : null}
      </div>
      {state.ranked.length ? (
        <figcaption data-slot="dot-map-side">
          <p><small>{state.label}</small><b>{state.total}</b></p>
          <ol>
            {state.ranked.map((r) => (
              <li key={r.id} data-active={r.active ? '' : undefined} style={{ '--share': r.share } as CSSProperties}><span>{r.label}</span><b>{r.value}</b></li>
            ))}
          </ol>
        </figcaption>
      ) : null}
    </figure>
  )
}
