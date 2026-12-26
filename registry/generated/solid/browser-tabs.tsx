// Generated from registry/browser-tabs/browser-tabs.spec.mjs: edit the spec, then run `pnpm generate`.
// A browser’s tab strip: tabs squeeze in and out as they open and close, the active one joins the toolbar below, and the address follows it.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createBrowserTabs, type BrowserTab } from '@uispace/core/browser-tabs'

export interface BrowserTabsProps {
  tabs: BrowserTab[]
  onSelect?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function BrowserTabs(props: BrowserTabsProps) {
  const controller = createBrowserTabs({
    tabs: props.tabs,
    onSelect: (event) => props.onSelect?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.tabs, (value) => controller.setTabs(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'browser-tabs', controller: controller, agent: {'actions':{'select':'Switch to a tab: pass its id.','close':'Close a tab: pass its id.','open':'Open a new tab.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="browser-tabs" data-us="" ref={root} class={props.class}>
      <div data-slot="browser-tabs-strip">
        <span data-slot="browser-tabs-lights" aria-hidden="true"><i></i><i></i><i></i></span>
        <div data-slot="browser-tabs-list" role="tablist" aria-label="Tabs">
          <For each={state().tabs} keyed={(t: any) => t.id}>
            {(t$: () => any) => (
              <div data-slot="browser-tabs-tab" role="presentation" data-id={t$().id} data-active={t$().on ? '' : undefined} style={{ '--hue': t$().hue, '--i': t$().i }}>
                <button type="button" role="tab" aria-keyshortcuts="Delete" aria-selected={t$().on ? 'true' : 'false'} tabindex={t$().on ? 0 : -1} onClick={() => controller.select(t$().id)}>
                  <span data-slot="browser-tabs-icon" aria-hidden="true">{t$().initial}</span>
                  <span data-slot="browser-tabs-title">{t$().title}</span>
                </button>
                <button type="button" data-slot="browser-tabs-close" tabindex="-1" aria-hidden="true" onClick={() => controller.close(t$().id)}>×</button>
              </div>
            )}
          </For>
        </div>
        <button type="button" data-slot="browser-tabs-new" aria-label="New tab" onClick={() => controller.open()}>+</button>
      </div>
      <div data-slot="browser-tabs-bar"><span data-slot="browser-tabs-url">{state().url}</span></div>
      <div data-slot="browser-tabs-page" role="tabpanel">
        <Show when={state().empty} fallback={<p><b>{state().title}</b></p>}>
          <p>No tabs open. Press + for one.</p>
        </Show>
      </div>
    </div>
  )
}
