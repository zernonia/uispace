// Generated from registry/toaster/toaster.spec.mjs: edit the spec, then run `pnpm generate`.
// Stacked toasts: older ones tuck behind the newest, hovering fans them out and pauses their timers, and each swipes away sideways. Call toast({ title }) from anywhere.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createToaster, type ToastStore } from '@uispace/core/toaster'

export interface ToasterProps {
  store?: ToastStore

  /** Added to the root element's classes. */
  class?: string
}

export function Toaster(props: ToasterProps) {
  const controller = createToaster({
    store: props.store,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.store, (value) => controller.setStore(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'toaster', controller: controller, agent: {'actions':{'dismiss':'Dismiss a toast: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="toaster" aria-label="Notifications" aria-live="polite" data-us="" ref={root} data-expanded={state().expanded ? '' : undefined} class={props.class}>
      <For each={state().toasts} keyed={(item: any) => item.id}>
        {(item$: () => any) => (
          <div data-slot="toaster-toast" role="status" data-toast-id={item$().id} data-leaving={item$().leaving ? '' : undefined}>
            <div data-slot="toaster-toast-title">{item$().title}</div>
            <Show when={item$().description}>
              <div data-slot="toaster-toast-description">{item$().description}</div>
            </Show>
            <button type="button" data-slot="toaster-toast-close" aria-label="Dismiss" onClick={() => controller.dismiss(item$().id)}>×</button>
          </div>
        )}
      </For>
    </section>
  )
}
