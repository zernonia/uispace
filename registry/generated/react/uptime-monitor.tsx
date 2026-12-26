'use client'
// Generated from registry/uptime-monitor/uptime-monitor.spec.mjs: edit the spec, then run `pnpm generate`.
// A status map of edge locations, each pin coloured by its health, beside a list of every location with its latency and uptime; choosing one on the map or in the list opens it in both, with its last 90 days.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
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
  className?: string
}

export function UptimeMonitor(props: UptimeMonitorProps) {
  const [controller] = useState(() => createUptimeMonitor({ heading: props.heading, subheading: props.subheading, regions: props.regions, selected: props.selected }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onSelect: props.onSelect })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setRegions(props.regions), [controller, props.regions])
  useEffect(() => controller.setSelected(props.selected), [controller, props.selected])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'uptime-monitor', controller: controller, agent: {'actions':{'select':'Choose a location, in the list and on the map: pass its id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="uptime-monitor" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="uptime-monitor-bar">
        <Status status={state.overallStatus} label={state.overall} />
        <small>{state.summary}</small>
      </div>
      <div data-slot="uptime-monitor-grid">
        <article data-slot="block-panel" data-panel="map">
          <header data-slot="block-panel-head"><h3>Edge network</h3></header>
          <TileMap markers={state.markers} selected={state.selected} zoom={0.85} center={[30, 18]} onSelect={($event) => controller.fromMap($event.id)} />
        </article>
        <article data-slot="block-panel" data-panel="list">
          <header data-slot="block-panel-head"><h3>Locations</h3></header>
          <ul data-slot="uptime-monitor-list">
            {state.rows.map((r) => (
              <li key={r.id}>
                <button type="button" aria-pressed={r.on ? 'true' : 'false'} data-status={r.status} onClick={() => controller.select(r.id)}>
                  <i aria-hidden="true"></i>
                  <span><b>{r.label}</b><small>{r.word}</small></span>
                  <span data-slot="uptime-monitor-nums"><b>{r.latency}</b><small>{r.uptime}</small></span>
                </button>
              </li>
            ))}
          </ul>
        </article>
      </div>
      <article data-slot="block-panel" data-panel="history">
        <header data-slot="block-panel-head"><h3>History</h3></header>
        <p data-slot="block-note">{state.historyTitle}</p>
        <UptimeBars services={state.services} />
      </article>
    </section>
  )
}
