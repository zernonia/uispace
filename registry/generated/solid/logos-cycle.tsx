// Generated from registry/logos-cycle/logos-cycle.spec.mjs: edit the spec, then run `pnpm generate`.
// A wall of customer names where, every few seconds, one tile flips over to a name that wasn’t showing.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createLogosCycle, type Logo } from '@uispace/core/blocks/logos-cycle'

export interface LogosCycleProps {
  heading?: string
  logos: Logo[]
  visible?: number

  /** Added to the root element's classes. */
  class?: string
}

export function LogosCycle(props: LogosCycleProps) {
  const controller = createLogosCycle({
    heading: props.heading,
    logos: props.logos,
    visible: props.visible,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.logos, (value) => controller.setLogos(value))
  createEffect(() => props.visible, (value) => controller.setVisible(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'logos-cycle', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="logos-cycle" data-block="" data-us="" ref={root} class={props.class}>
      <p data-slot="logos-cycle-title">{state().heading}</p>
      <ul data-slot="logos-cycle-grid">
        <For each={state().cells} keyed={(c: any) => c.key}>
          {(c$: () => any) => (
            <li data-slot="logos-cycle-cell">
              <Show when={c$().src} fallback={<span data-slot="logo-mark">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d={c$().mark}></path></svg>
                {c$().name}
              </span>}>
                <img data-slot="logo-image" draggable="false" decoding="async" src={c$().src} alt={c$().name} />
              </Show>
            </li>
          )}
        </For>
      </ul>
    </section>
  )
}
