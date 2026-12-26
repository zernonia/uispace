// Generated from registry/logos-marquee/logos-marquee.spec.mjs: edit the spec, then run `pnpm generate`.
// Customer names in a strip that scrolls on its own, fading at both edges and pausing under the pointer.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createLogosMarquee, type Logo } from '@uispace/core/blocks/logos-marquee'

export interface LogosMarqueeProps {
  heading?: string
  logos: Logo[]
  duration?: number

  /** Added to the root element's classes. */
  class?: string
}

export function LogosMarquee(props: LogosMarqueeProps) {
  const controller = createLogosMarquee({
    heading: props.heading,
    logos: props.logos,
    duration: props.duration,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.logos, (value) => controller.setLogos(value))
  createEffect(() => props.duration, (value) => controller.setDuration(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'logos-marquee', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="logos-marquee" data-block="" data-us="" ref={root} class={props.class} style={{ '--duration': state().duration }}>
      <Show when={state().heading}>
        <p data-slot="logos-marquee-heading">{state().heading}</p>
      </Show>
      <div data-slot="logos-marquee-viewport">
        <ul data-slot="logos-marquee-track">
          <For each={state().cells} keyed={(c: any) => c.id}>
            {(c$: () => any) => (
              <li data-slot="logos-marquee-logo" aria-hidden={c$().copy ? 'true' : undefined}>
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
      </div>
    </section>
  )
}
