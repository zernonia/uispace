// Generated from registry/site-preview/site-preview.spec.mjs: edit the spec, then run `pnpm generate`.
// A site preview: browser tabs over a page; picking a tab shows that page.
import { createEffect, createSignal, onSettled, Show } from 'solid-js'
import { createSitePreview, type PreviewPage } from '@uispace/core/blocks/site-preview'
import { BrowserTabs } from './browser-tabs'

export interface SitePreviewProps {
  heading?: string
  subheading?: string
  pages: PreviewPage[]
  onOpen?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function SitePreview(props: SitePreviewProps) {
  const controller = createSitePreview({
    heading: props.heading,
    subheading: props.subheading,
    pages: props.pages,
    onOpen: (event) => props.onOpen?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.pages, (value) => controller.setPages(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'site-preview', controller: controller, agent: {'actions':{'open':'Show a page: pass the tab id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="site-preview" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="site-preview-window">
        <BrowserTabs tabs={state().tabs} onSelect={($event) => controller.open($event.id)} />
        <div data-slot="site-preview-page" aria-live="polite" style={{ '--hue': state().hue }}>
          <Show when={state().image}>
            <img alt="" decoding="async" src={state().image} />
          </Show>
          <div><h3>{state().title}</h3><p>{state().text}</p></div>
        </div>
      </div>
    </section>
  )
}
