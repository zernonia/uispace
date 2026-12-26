'use client'
// Generated from registry/toaster/toaster.spec.mjs: edit the spec, then run `pnpm generate`.
// Stacked toasts: older ones tuck behind the newest, hovering fans them out and pauses their timers, and each swipes away sideways. Call toast({ title }) from anywhere.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createToaster, type ToastStore } from '@uispace/core/toaster'

export interface ToasterProps {
  store?: ToastStore

  /** Added to the root element's classes. */
  className?: string
}

export function Toaster(props: ToasterProps) {
  const [controller] = useState(() => createToaster({ store: props.store }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  useEffect(() => controller.setStore(props.store), [controller, props.store])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'toaster', controller: controller, agent: {'actions':{'dismiss':'Dismiss a toast: pass its id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="toaster" aria-label="Notifications" aria-live="polite" data-us="" ref={root} data-expanded={state.expanded ? '' : undefined} className={props.className}>
      {state.toasts.map((item) => (
        <div key={item.id} data-slot="toaster-toast" role="status" data-toast-id={item.id} data-leaving={item.leaving ? '' : undefined}>
          <div data-slot="toaster-toast-title">{item.title}</div>
          {item.description ? (
            <div data-slot="toaster-toast-description">{item.description}</div>
          ) : null}
          <button type="button" data-slot="toaster-toast-close" aria-label="Dismiss" onClick={() => controller.dismiss(item.id)}>×</button>
        </div>
      ))}
    </section>
  )
}
