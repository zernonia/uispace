'use client'
// Generated from registry/cookie-consent/cookie-consent.spec.mjs: edit the spec, then run `pnpm generate`.
// A cookie notice: accept, reject, or open the choices and switch each kind on or off; once decided the card drops away.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createCookieConsent, type CookieKind } from '@uispace/core/blocks/cookie-consent'

export interface CookieConsentProps {
  title: string
  text: string
  kinds: CookieKind[]
  onDecide?: (event: { accepted: string[] }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function CookieConsent(props: CookieConsentProps) {
  const [controller] = useState(() => createCookieConsent({ title: props.title, text: props.text, kinds: props.kinds }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onDecide: props.onDecide })
  })
  useEffect(() => controller.setTitle(props.title), [controller, props.title])
  useEffect(() => controller.setText(props.text), [controller, props.text])
  useEffect(() => controller.setKinds(props.kinds), [controller, props.kinds])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'cookie-consent', controller: controller, agent: {'actions':{'customize':'Open the choices per kind of cookie.','flip':'Switch one kind of cookie on or off: pass its id.','acceptAll':'Accept every cookie.','rejectAll':'Reject every optional cookie.','save':'Save the choices as they are.','reopen':'Show the notice again.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="cookie-consent" data-block="" data-us="" ref={root} className={props.className}>
      {!state.decided ? (
        <div data-slot="cookie-consent-card" role="region" aria-label={state.title} data-leaving={state.leaving ? '' : undefined} data-open={state.open ? '' : undefined}>
          <h2>{state.title}</h2>
          <p>{state.text}</p>
          <div data-slot="cookie-consent-choices">
            <div>
              {state.kinds.map((k) => (
                <div key={k.id} data-slot="cookie-consent-kind">
                  <span><strong>{k.label}</strong><span>{k.text}</span></span>
                  <button type="button" role="switch" data-slot="cookie-consent-switch" aria-checked={k.on ? 'true' : 'false'} aria-disabled={k.required ? 'true' : undefined} aria-label={k.label} onClick={() => controller.flip(k.id)}><span aria-hidden="true"></span></button>
                </div>
              ))}
            </div>
          </div>
          <div data-slot="cookie-consent-actions">
            <button type="button" data-slot="button" data-variant="ghost" aria-expanded={state.open ? 'true' : 'false'} onClick={() => controller.customize()}>{state.open ? 'Hide choices' : 'Customize'}</button>
            <button type="button" data-slot="button" data-variant="outline" onClick={() => controller.rejectAll()}>Reject all</button>
            {state.open ? (
              <button type="button" data-slot="button" data-variant="solid" onClick={() => controller.save()}>Save choices</button>
            ) : (
              <button type="button" data-slot="button" data-variant="solid" onClick={() => controller.acceptAll()}>Accept all</button>
            )}
          </div>
        </div>
      ) : (
        <p data-slot="cookie-consent-saved" role="status">
          {'Your cookie choices are saved. '}
          <button type="button" onClick={() => controller.reopen()}>Change them</button>
        </p>
      )}
    </section>
  )
}
