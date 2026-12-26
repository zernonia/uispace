// Generated from registry/site-preview/site-preview.spec.mjs: edit the spec, then run `pnpm generate`.
// A site preview: browser tabs over a page; picking a tab shows that page.
// <us-site-preview>: set `heading`, `subheading`, `pages` as properties, listen for "open" (the event's detail).
import { createSitePreview, type PreviewPage } from '@uispace/core/blocks/site-preview'
import { attr, text, toggle } from '@uispace/web/render'
import { defineBrowserTabs } from './browser-tabs'

export class SitePreviewElement extends HTMLElement {

  #controller = createSitePreview({
    heading: undefined,
    subheading: undefined,
    pages: [] as PreviewPage[],
    onOpen: (detail) => this.dispatchEvent(new CustomEvent('open', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #heading?: string
  get heading(): string | undefined { return this.#heading }
  set heading(value: string | undefined) {
    this.#heading = value
    this.#controller.setHeading(value)
  }

  #subheading?: string
  get subheading(): string | undefined { return this.#subheading }
  set subheading(value: string | undefined) {
    this.#subheading = value
    this.#controller.setSubheading(value)
  }

  #pages: PreviewPage[] = [] as PreviewPage[]
  get pages(): PreviewPage[] { return this.#pages }
  set pages(value: PreviewPage[]) {
    this.#pages = value
    this.#controller.setPages(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineBrowserTabs()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "site-preview")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createComment('if')
    const n1show = toggle(n1, () => {
      const n2 = document.createElement('header')
      n2.setAttribute('data-slot', "block-head")
      const n3 = document.createElement('h2')
      const n4 = document.createTextNode('')
      n3.append(n4)
      n2.append(n3)
      const n5 = document.createElement('p')
      const n6 = document.createTextNode('')
      n5.append(n6)
      n2.append(n5)
      return { nodes: [n2], update: () => {
        n4.data = text(state.heading)
        n6.data = text(state.subheading)
      } }
    }, undefined)
    n0.append(n1)
    const n7 = document.createElement('div')
    n7.setAttribute('data-slot', "site-preview-window")
    const n8 = document.createElement('us-browser-tabs') as any
    n8.addEventListener('select', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.open($event.id) })
    n7.append(n8)
    const n9 = document.createElement('div')
    n9.setAttribute('data-slot', "site-preview-page")
    n9.setAttribute('aria-live', "polite")
    const n10 = document.createComment('if')
    const n10show = toggle(n10, () => {
      const n11 = document.createElement('img')
      n11.setAttribute('alt', "")
      n11.setAttribute('decoding', "async")
      return { nodes: [n11], update: () => {
        attr(n11, 'src', state.image)
      } }
    }, undefined)
    n9.append(n10)
    const n12 = document.createElement('div')
    const n13 = document.createElement('h3')
    const n14 = document.createTextNode('')
    n13.append(n14)
    n12.append(n13)
    const n15 = document.createElement('p')
    const n16 = document.createTextNode('')
    n15.append(n16)
    n12.append(n15)
    n9.append(n12)
    n7.append(n9)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      if (n8.tabs !== (state.tabs)) n8.tabs = state.tabs
      n9.style.setProperty('--hue', text(state.hue))
      n10show(Boolean(state.image))
      n14.data = text(state.title)
      n16.data = text(state.text)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'site-preview', controller: controller, agent: {'actions':{'open':'Show a page: pass the tab id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineSitePreview(tag = 'us-site-preview') {
  if (!customElements.get(tag)) customElements.define(tag, SitePreviewElement)
}
