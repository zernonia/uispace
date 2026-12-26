// Generated from registry/app-launcher/app-launcher.spec.mjs: edit the spec, then run `pnpm generate`.
// A desktop: apps in a dock open their window, and a radial menu holds quick actions.
import { createEffect, createSignal, onSettled, Show } from 'solid-js'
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
  class?: string
}

export function AppLauncher(props: AppLauncherProps) {
  const controller = createAppLauncher({
    heading: props.heading,
    subheading: props.subheading,
    apps: props.apps,
    actions: props.actions,
    onOpen: (event) => props.onOpen?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.apps, (value) => controller.setApps(value))
  createEffect(() => props.actions, (value) => controller.setActions(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'app-launcher', controller: controller, agent: {'actions':{'open':'Open an app window: pass the app id.','close':'Close the open window.','action':'Run a quick action from the radial menu: pass its label.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="app-launcher" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="app-launcher-desk">
        <Show when={state().open}>
          <div data-slot="app-launcher-window" role="dialog" aria-label={state().title} style={{ '--app': state().color }}>
            <header>
              <button type="button" aria-label="Close" onClick={() => controller.close()}></button>
              <i></i>
              <i></i>
              <b>{state().title}</b>
            </header>
            <div>
              <span aria-hidden="true">{state().icon}</span>
              <p>{state().title}{' is open.'}</p>
            </div>
          </div>
        </Show>
        <div data-slot="app-launcher-menu">
          <RadialMenu items={state().actions} onSelect={($event) => controller.action($event.item.label)} />
          <small aria-live="polite">{state().last}</small>
        </div>
        <Dock items={state().apps} onSelect={($event) => controller.open($event.item.id)} />
      </div>
    </section>
  )
}
