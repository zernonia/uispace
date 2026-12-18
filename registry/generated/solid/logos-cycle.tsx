// Generated from registry/logos-cycle/logos-cycle.spec.mjs: edit the spec, then run `pnpm generate`.
// A wall of customer names where, every few seconds, one tile flips over to a name that wasn’t showing.
import { createEffect, createSignal, For, onSettled } from 'solid-js'
import { createLogosCycle } from '@uispace/core/blocks/logos-cycle'

export interface LogosCycleProps {
  heading?: string
  logos: string[]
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
    <section data-slot="logos-cycle" data-block="" ref={root} class={props.class}>
      <p data-slot="logos-cycle-title">{state().heading}</p>
      <ul data-slot="logos-cycle-grid">
        <For each={state().cells} keyed={(c: any) => c.key}>
          {(c$: () => any) => (
            <li data-slot="logos-cycle-cell"><span>{c$().name}</span></li>
          )}
        </For>
      </ul>
    </section>
  )
}
