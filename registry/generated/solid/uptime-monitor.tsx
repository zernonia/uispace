// Generated from registry/uptime-monitor/uptime-monitor.spec.mjs: edit the spec, then run `pnpm generate`.
// A status map of edge locations, each pin coloured by its health, beside a list of every location with its latency and uptime; choosing one on the map or in the list opens it in both, with its last 90 days.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createUptimeMonitor, type EdgeRegion } from '@uispace/maps/blocks/uptime-monitor'
import { Status } from './status'
import { TileMap } from './tile-map'
import { UptimeBars } from './uptime-bars'

export interface UptimeMonitorProps {
  heading?: string
  subheading?: string
  regions: EdgeRegion[]
  selected?: string
  onSelect?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function UptimeMonitor(props: UptimeMonitorProps) {
  const controller = createUptimeMonitor({
    heading: props.heading,
    subheading: props.subheading,
    regions: props.regions,
    selected: props.selected,
    onSelect: (event) => props.onSelect?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.regions, (value) => controller.setRegions(value))
  createEffect(() => props.selected, (value) => controller.setSelected(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'uptime-monitor', controller: controller, agent: {'actions':{'select':'Choose a location, in the list and on the map: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="uptime-monitor" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="uptime-monitor-bar">
        <Status status={state().overallStatus} label={state().overall} />
        <small>{state().summary}</small>
      </div>
      <div data-slot="uptime-monitor-grid">
        <article data-slot="block-panel" data-panel="map">
          <header data-slot="block-panel-head"><h3>Edge network</h3></header>
          <TileMap markers={state().markers} selected={state().selected} zoom={0.85} center={[30, 18]} onSelect={($event) => controller.fromMap($event.id)} />
        </article>
        <article data-slot="block-panel" data-panel="list">
          <header data-slot="block-panel-head"><h3>Locations</h3></header>
          <ul data-slot="uptime-monitor-list">
            <For each={state().rows} keyed={(r: any) => r.id}>
              {(r$: () => any) => (
                <li>
                  <button type="button" aria-pressed={r$().on ? 'true' : 'false'} data-status={r$().status} onClick={() => controller.select(r$().id)}>
                    <i aria-hidden="true"></i>
                    <span><b>{r$().label}</b><small>{r$().word}</small></span>
                    <span data-slot="uptime-monitor-nums"><b>{r$().latency}</b><small>{r$().uptime}</small></span>
                  </button>
                </li>
              )}
            </For>
          </ul>
        </article>
      </div>
      <article data-slot="block-panel" data-panel="history">
        <header data-slot="block-panel-head"><h3>History</h3></header>
        <p data-slot="block-note">{state().historyTitle}</p>
        <UptimeBars services={state().services} />
      </article>
    </section>
  )
}
