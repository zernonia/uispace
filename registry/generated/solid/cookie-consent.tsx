// Generated from registry/cookie-consent/cookie-consent.spec.mjs: edit the spec, then run `pnpm generate`.
// A cookie notice: accept, reject, or open the choices and switch each kind on or off; once decided the card drops away.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createCookieConsent, type CookieKind } from '@uispace/core/blocks/cookie-consent'

export interface CookieConsentProps {
  title: string
  text: string
  kinds: CookieKind[]
  onDecide?: (event: { accepted: string[] }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function CookieConsent(props: CookieConsentProps) {
  const controller = createCookieConsent({
    title: props.title,
    text: props.text,
    kinds: props.kinds,
    onDecide: (event) => props.onDecide?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.title, (value) => controller.setTitle(value))
  createEffect(() => props.text, (value) => controller.setText(value))
  createEffect(() => props.kinds, (value) => controller.setKinds(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'cookie-consent', controller: controller, agent: {'actions':{'customize':'Open the choices per kind of cookie.','flip':'Switch one kind of cookie on or off: pass its id.','acceptAll':'Accept every cookie.','rejectAll':'Reject every optional cookie.','save':'Save the choices as they are.','reopen':'Show the notice again.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="cookie-consent" data-block="" data-us="" ref={root} class={props.class}>
      <Show when={!state().decided} fallback={<p data-slot="cookie-consent-saved" role="status">
        {'Your cookie choices are saved. '}
        <button type="button" onClick={() => controller.reopen()}>Change them</button>
      </p>}>
        <div data-slot="cookie-consent-card" role="region" aria-label={state().title} data-leaving={state().leaving ? '' : undefined} data-open={state().open ? '' : undefined}>
          <h2>{state().title}</h2>
          <p>{state().text}</p>
          <div data-slot="cookie-consent-choices">
            <div>
              <For each={state().kinds} keyed={(k: any) => k.id}>
                {(k$: () => any) => (
                  <div data-slot="cookie-consent-kind">
                    <span><strong>{k$().label}</strong><span>{k$().text}</span></span>
                    <button type="button" role="switch" data-slot="cookie-consent-switch" aria-checked={k$().on ? 'true' : 'false'} aria-disabled={k$().required ? 'true' : undefined} aria-label={k$().label} onClick={() => controller.flip(k$().id)}><span aria-hidden="true"></span></button>
                  </div>
                )}
              </For>
            </div>
          </div>
          <div data-slot="cookie-consent-actions">
            <button type="button" data-slot="button" data-variant="ghost" aria-expanded={state().open ? 'true' : 'false'} onClick={() => controller.customize()}>{state().open ? 'Hide choices' : 'Customize'}</button>
            <button type="button" data-slot="button" data-variant="outline" onClick={() => controller.rejectAll()}>Reject all</button>
            <Show when={state().open} fallback={<button type="button" data-slot="button" data-variant="solid" onClick={() => controller.acceptAll()}>Accept all</button>}>
              <button type="button" data-slot="button" data-variant="solid" onClick={() => controller.save()}>Save choices</button>
            </Show>
          </div>
        </div>
      </Show>
    </section>
  )
}
