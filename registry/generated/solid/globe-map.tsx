// Generated from registry/globe-map/globe-map.spec.mjs: edit the spec, then run `pnpm generate`.
// An orthographic Earth that turns slowly by itself: drag to spin it and fling to let it coast, places breathe on its face, arcs follow great circles with a light running along them, and choosing a place turns the globe to face it.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createGlobeMap, type MapPoint, type GlobeArc, type GeoInput } from '@uispace/maps/globe-map'

export interface GlobeMapProps {
  geo: GeoInput
  markers?: MapPoint[]
  arcs?: GlobeArc[]
  object?: string
  still?: boolean
  speed?: number
  format?: Intl.NumberFormatOptions
  selected?: string
  list?: boolean
  onSelect?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function GlobeMap(props: GlobeMapProps) {
  const controller = createGlobeMap({
    geo: props.geo,
    markers: props.markers,
    arcs: props.arcs,
    object: props.object,
    still: props.still,
    speed: props.speed,
    format: props.format,
    selected: props.selected,
    list: props.list,
    onSelect: (event) => props.onSelect?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['figure']

  createEffect(() => props.geo, (value) => controller.setGeo(value))
  createEffect(() => props.markers, (value) => controller.setMarkers(value))
  createEffect(() => props.arcs, (value) => controller.setArcs(value))
  createEffect(() => props.object, (value) => controller.setObject(value))
  createEffect(() => props.still, (value) => controller.setStill(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  createEffect(() => props.format, (value) => controller.setFormat(value))
  createEffect(() => props.selected, (value) => controller.setSelected(value))
  createEffect(() => props.list, (value) => controller.setList(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'globe-map', controller: controller, agent: {'actions':{'focus':'Turn the globe to face a place and select it: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <figure data-slot="globe-map" data-us="" ref={root} data-dragging={state().dragging ? '' : undefined} class={props.class}>
      <div data-slot="globe-map-plot" tabindex="0" role="application" aria-roledescription="map" aria-label={state().summary}>
        <canvas data-slot="globe-map-canvas" aria-hidden="true"></canvas>
        <Show when={state().tip}>
          <div data-slot="globe-map-tip" aria-hidden="true" data-below={state().tip?.below ? '' : undefined} style={{ '--x': state().tip?.x ?? '0%', '--y': state().tip?.y ?? '0%' }}>
            <small>{state().tip?.label ?? ''}</small>
            <Show when={state().tip?.value}>
              <b>{state().tip?.value ?? ''}</b>
            </Show>
          </div>
        </Show>
      </div>
      <Show when={state().list}>
        <ul data-slot="globe-map-places" aria-label="Places">
          <For each={state().markers} keyed={(m: any) => m.id}>
            {(m$: () => any) => (
              <li>
                <button type="button" data-slot="globe-map-place" aria-pressed={m$().selected ? 'true' : 'false'} data-active={m$().active ? '' : undefined} onClick={() => controller.focus(m$().id)}>
                  <i aria-hidden="true"></i>
                  <span>{m$().label}</span>
                  <Show when={m$().value}>
                    <b>{m$().value}</b>
                  </Show>
                </button>
              </li>
            )}
          </For>
        </ul>
      </Show>
    </figure>
  )
}
