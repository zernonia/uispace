'use client'
// Generated from registry/site-preview/site-preview.spec.mjs: edit the spec, then run `pnpm generate`.
// A site preview: browser tabs over a page; picking a tab shows that page.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createSitePreview, type PreviewPage } from '@uispace/core/blocks/site-preview'
import { BrowserTabs } from './browser-tabs'

export interface SitePreviewProps {
  heading?: string
  subheading?: string
  pages: PreviewPage[]
  onOpen?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function SitePreview(props: SitePreviewProps) {
  const [controller] = useState(() => createSitePreview({ heading: props.heading, subheading: props.subheading, pages: props.pages }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onOpen: props.onOpen })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setPages(props.pages), [controller, props.pages])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'site-preview', controller: controller, agent: {'actions':{'open':'Show a page: pass the tab id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="site-preview" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="site-preview-window">
        <BrowserTabs tabs={state.tabs} onSelect={($event) => controller.open($event.id)} />
        <div data-slot="site-preview-page" aria-live="polite" style={{ '--hue': state.hue } as CSSProperties}>
          {state.image ? (
            <img alt="" decoding="async" src={state.image} />
          ) : null}
          <div><h3>{state.title}</h3><p>{state.text}</p></div>
        </div>
      </div>
    </section>
  )
}
