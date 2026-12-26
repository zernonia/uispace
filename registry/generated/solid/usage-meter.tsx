// Generated from registry/usage-meter/usage-meter.spec.mjs: edit the spec, then run `pnpm generate`.
// Plan usage: a meter per limit that fills as it scrolls in, turning amber near the limit and red past it, with what is left and when it resets.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createUsageMeter, type Usage } from '@uispace/core/usage-meter'

export interface UsageMeterProps {
  items: Usage[]
  plan?: string
  resets?: string
  onUpgrade?: (event: Record<string, never>) => void

  /** Added to the root element's classes. */
  class?: string
}

export function UsageMeter(props: UsageMeterProps) {
  const controller = createUsageMeter({
    items: props.items,
    plan: props.plan,
    resets: props.resets,
    onUpgrade: (event) => props.onUpgrade?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.items, (value) => controller.setItems(value))
  createEffect(() => props.plan, (value) => controller.setPlan(value))
  createEffect(() => props.resets, (value) => controller.setResets(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'usage-meter', controller: controller, agent: {'actions':{'upgrade':'Follow the Upgrade button.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="usage-meter" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <header data-slot="usage-meter-head">
        <div>
          <h3>{state().plan}</h3>
          <Show when={state().resets}>
            <small>{state().resets}</small>
          </Show>
        </div>
        <Show when={state().warn}>
          <button type="button" data-slot="button" data-variant="solid" data-size="sm" onClick={() => controller.upgrade()}>Upgrade</button>
        </Show>
      </header>
      <ul>
        <For each={state().items} keyed={(u: any) => u.id}>
          {(u$: () => any) => (
            <li data-slot="usage-meter-item" data-level={u$().level} style={{ '--pct': u$().pct, '--i': u$().i }}>
              <div data-slot="usage-meter-row"><b>{u$().label}</b><span>{u$().text}</span></div>
              <div data-slot="usage-meter-track" role="meter" aria-valuemin="0" aria-valuemax={u$().limit} aria-valuenow={u$().used} aria-label={u$().label}><span data-slot="usage-meter-fill"></span></div>
              <small>{u$().left}</small>
            </li>
          )}
        </For>
      </ul>
    </section>
  )
}
