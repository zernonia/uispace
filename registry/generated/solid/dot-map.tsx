// Generated from registry/dot-map/dot-map.spec.mjs: edit the spec, then run `pnpm generate`.
// The land as a grid of dots with places glowing on it, each sized by its value and breathing: pointing at one shows its value, the busiest are listed beside the map, and a place that grows flashes.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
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
  class?: string
}

export function DotMap(props: DotMapProps) {
  const controller = createDotMap({
    geo: props.geo,
    points: props.points,
    object: props.object,
    projection: props.projection,
    spacing: props.spacing,
    top: props.top,
    label: props.label,
    format: props.format,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['figure']

  createEffect(() => props.geo, (value) => controller.setGeo(value))
  createEffect(() => props.points, (value) => controller.setPoints(value))
  createEffect(() => props.object, (value) => controller.setObject(value))
  createEffect(() => props.projection, (value) => controller.setProjection(value))
  createEffect(() => props.spacing, (value) => controller.setSpacing(value))
  createEffect(() => props.top, (value) => controller.setTop(value))
  createEffect(() => props.label, (value) => controller.setLabel(value))
  createEffect(() => props.format, (value) => controller.setFormat(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'dot-map', controller: controller, agent: {'actions':{'highlight':'Show one place’s value by its index; -1 clears it.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <figure data-slot="dot-map" data-us="" ref={root} data-shown={state().shown ? '' : undefined} class={props.class}>
      <div data-slot="dot-map-plot" tabindex="0" role="application" aria-roledescription="map" aria-label={state().summary} style={{ '--ratio': state().ratio }}>
        <svg data-slot="dot-map-svg" aria-hidden="true" viewBox={state().box}>
          <path data-slot="dot-map-dots" d={state().dots}></path>
          <For each={state().places} keyed={(p: any) => p.key}>
            {(p$: () => any) => (
              <g data-slot="dot-map-place" data-index={p$().index} data-active={p$().active ? '' : undefined} data-flash={p$().flash ? '' : undefined} style={{ '--delay': p$().delay }}>
                <circle data-slot="dot-map-hit" r="12" cx={p$().x} cy={p$().y}></circle>
                <circle data-slot="dot-map-ring" cx={p$().x} cy={p$().y} r={p$().r}></circle>
                <circle data-slot="dot-map-dot" cx={p$().x} cy={p$().y} r={p$().r}></circle>
              </g>
            )}
          </For>
        </svg>
        <Show when={state().tip}>
          <div data-slot="dot-map-tip" aria-hidden="true" data-below={state().tip?.below ? '' : undefined} style={{ '--x': state().tip?.x ?? '0%', '--y': state().tip?.y ?? '0%' }}>
            <small>{state().tip?.label ?? ''}</small>
            <b>{state().tip?.value ?? ''}</b>
          </div>
        </Show>
      </div>
      <Show when={state().ranked.length}>
        <figcaption data-slot="dot-map-side">
          <p><small>{state().label}</small><b>{state().total}</b></p>
          <ol>
            <For each={state().ranked} keyed={(r: any) => r.id}>
              {(r$: () => any) => (
                <li data-active={r$().active ? '' : undefined} style={{ '--share': r$().share }}><span>{r$().label}</span><b>{r$().value}</b></li>
              )}
            </For>
          </ol>
        </figcaption>
      </Show>
    </figure>
  )
}
