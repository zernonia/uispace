'use client'
// Generated from registry/browser-tabs/browser-tabs.spec.mjs: edit the spec, then run `pnpm generate`.
// A browser’s tab strip: tabs squeeze in and out as they open and close, the active one joins the toolbar below, and the address follows it.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createBrowserTabs, type BrowserTab } from '@uispace/core/browser-tabs'

export interface BrowserTabsProps {
  tabs: BrowserTab[]
  onSelect?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function BrowserTabs(props: BrowserTabsProps) {
  const [controller] = useState(() => createBrowserTabs({ tabs: props.tabs }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onSelect: props.onSelect })
  })
  useEffect(() => controller.setTabs(props.tabs), [controller, props.tabs])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'browser-tabs', controller: controller, agent: {'actions':{'select':'Switch to a tab: pass its id.','close':'Close a tab: pass its id.','open':'Open a new tab.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="browser-tabs" data-us="" ref={root} className={props.className}>
      <div data-slot="browser-tabs-strip">
        <span data-slot="browser-tabs-lights" aria-hidden="true"><i></i><i></i><i></i></span>
        <div data-slot="browser-tabs-list" role="tablist" aria-label="Tabs">
          {state.tabs.map((t) => (
            <div key={t.id} data-slot="browser-tabs-tab" role="presentation" data-id={t.id} data-active={t.on ? '' : undefined} style={{ '--hue': t.hue, '--i': t.i } as CSSProperties}>
              <button type="button" role="tab" aria-keyshortcuts="Delete" aria-selected={t.on ? 'true' : 'false'} tabIndex={t.on ? 0 : -1} onClick={() => controller.select(t.id)}>
                <span data-slot="browser-tabs-icon" aria-hidden="true">{t.initial}</span>
                <span data-slot="browser-tabs-title">{t.title}</span>
              </button>
              <button type="button" data-slot="browser-tabs-close" tabIndex={-1} aria-hidden="true" onClick={() => controller.close(t.id)}>×</button>
            </div>
          ))}
        </div>
        <button type="button" data-slot="browser-tabs-new" aria-label="New tab" onClick={() => controller.open()}>+</button>
      </div>
      <div data-slot="browser-tabs-bar"><span data-slot="browser-tabs-url">{state.url}</span></div>
      <div data-slot="browser-tabs-page" role="tabpanel">
        {state.empty ? (
          <p>No tabs open. Press + for one.</p>
        ) : (
          <p><b>{state.title}</b></p>
        )}
      </div>
    </div>
  )
}
