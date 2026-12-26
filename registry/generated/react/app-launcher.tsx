'use client'
// Generated from registry/app-launcher/app-launcher.spec.mjs: edit the spec, then run `pnpm generate`.
// A desktop: apps in a dock open their window, and a radial menu holds quick actions.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createAppLauncher, type DockItem, type RadialItem } from '@uispace/core/blocks/app-launcher'
import { RadialMenu } from './radial-menu'
import { Dock } from './dock'

export interface AppLauncherProps {
  heading?: string
  subheading?: string
  apps: DockItem[]
  actions: RadialItem[]
  onOpen?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function AppLauncher(props: AppLauncherProps) {
  const [controller] = useState(() => createAppLauncher({ heading: props.heading, subheading: props.subheading, apps: props.apps, actions: props.actions }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onOpen: props.onOpen })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setApps(props.apps), [controller, props.apps])
  useEffect(() => controller.setActions(props.actions), [controller, props.actions])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'app-launcher', controller: controller, agent: {'actions':{'open':'Open an app window: pass the app id.','close':'Close the open window.','action':'Run a quick action from the radial menu: pass its label.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="app-launcher" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="app-launcher-desk">
        {state.open ? (
          <div data-slot="app-launcher-window" role="dialog" aria-label={state.title} style={{ '--app': state.color } as CSSProperties}>
            <header>
              <button type="button" aria-label="Close" onClick={() => controller.close()}></button>
              <i></i>
              <i></i>
              <b>{state.title}</b>
            </header>
            <div>
              <span aria-hidden="true">{state.icon}</span>
              <p>{state.title}{' is open.'}</p>
            </div>
          </div>
        ) : null}
        <div data-slot="app-launcher-menu">
          <RadialMenu items={state.actions} onSelect={($event) => controller.action($event.item.label)} />
          <small aria-live="polite">{state.last}</small>
        </div>
        <Dock items={state.apps} onSelect={($event) => controller.open($event.item.id)} />
      </div>
    </section>
  )
}
