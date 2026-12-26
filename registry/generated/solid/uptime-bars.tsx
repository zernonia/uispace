// Generated from registry/uptime-bars/uptime-bars.spec.mjs: edit the spec, then run `pnpm generate`.
// A status page’s uptime: a bar per day per service that rises in one after another and tells its day and state on hover or focus.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createUptimeBars, type Service } from '@uispace/core/uptime-bars'

export interface UptimeBarsProps {
  services: Service[]
  label?: string

  /** Added to the root element's classes. */
  class?: string
}

export function UptimeBars(props: UptimeBarsProps) {
  const controller = createUptimeBars({
    services: props.services,
    label: props.label,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.services, (value) => controller.setServices(value))
  createEffect(() => props.label, (value) => controller.setLabel(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'uptime-bars', controller: controller, agent: {'actions':[]} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="uptime-bars" data-us="" ref={root} data-visible={state().visible ? '' : undefined} data-warm={state().warm ? '' : undefined} class={props.class}>
      <header data-slot="uptime-bars-head" data-ok={state().ok ? '' : undefined}><span aria-hidden="true"></span><b>{state().all}</b></header>
      <For each={state().services} keyed={(s: any) => s.id}>
        {(s$: () => any) => (
          <div data-slot="uptime-bars-service">
            <p data-slot="uptime-bars-name">
              <b>{s$().name}</b>
              <span data-state={s$().state}>{s$().stateText}</span>
            </p>
            <ol data-slot="uptime-bars-days" aria-label={s$().name + ', ' + s$().uptime}>
              <For each={s$().days} keyed={(d: any) => d.id}>
                {(d$: () => any) => (
                  <li data-slot="uptime-bars-day" tabindex="0" data-day={d$().d} aria-label={d$().tip} onPointerEnter={() => controller.hover(d$().key)} onFocus={() => controller.hover(d$().key)} onPointerLeave={() => controller.leave()} onBlur={() => controller.leave()} style={{ '--i': d$().i }}>
                    <Show when={d$().on}>
                      <span data-slot="uptime-bars-tip" role="tooltip">{d$().tip}</span>
                    </Show>
                  </li>
                )}
              </For>
            </ol>
            <p data-slot="uptime-bars-foot">
              <small>{s$().span}</small>
              <small>{s$().uptime}</small>
              <small>Today</small>
            </p>
          </div>
        )}
      </For>
    </section>
  )
}
