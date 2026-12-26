// Generated from registry/cta-download/cta-download.spec.mjs: edit the spec, then run `pnpm generate`.
// A download call to action: choose the platform and the button fills like a progress bar before saying the download started, beside a floating app icon.
// <us-cta-download>: set `heading`, `subheading`, `app`, `version`, `platforms` as properties, listen for "download" (the event's detail).
import { createCtaDownload, type Platform } from '@uispace/core/blocks/cta-download'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import '@ui-sdk/web/segmented-control'

export class CtaDownloadElement extends HTMLElement {

  #controller = createCtaDownload({
    heading: undefined as unknown as string,
    subheading: undefined,
    app: undefined,
    version: undefined,
    platforms: [] as Platform[],
    onDownload: (detail) => this.dispatchEvent(new CustomEvent('download', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #heading: string = undefined as unknown as string
  get heading(): string { return this.#heading }
  set heading(value: string) {
    this.#heading = value
    this.#controller.setHeading(value)
  }

  #subheading?: string
  get subheading(): string | undefined { return this.#subheading }
  set subheading(value: string | undefined) {
    this.#subheading = value
    this.#controller.setSubheading(value)
  }

  #app?: string
  get app(): string | undefined { return this.#app }
  set app(value: string | undefined) {
    this.#app = value
    this.#controller.setApp(value)
  }

  #version?: string
  get version(): string | undefined { return this.#version }
  set version(value: string | undefined) {
    this.#version = value
    this.#controller.setVersion(value)
  }

  #platforms: Platform[] = [] as Platform[]
  get platforms(): Platform[] { return this.#platforms }
  set platforms(value: Platform[]) {
    this.#platforms = value
    this.#controller.setPlatforms(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "cta-download")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "cta-download-panel")
    const n2 = document.createElement('div')
    n2.setAttribute('data-slot', "cta-download-icon")
    n2.setAttribute('aria-hidden', "true")
    const n3 = document.createElement('b')
    const n4 = document.createTextNode('')
    n3.append(n4)
    n2.append(n3)
    n1.append(n2)
    const n5 = document.createElement('div')
    n5.setAttribute('data-slot', "cta-download-copy")
    const n6 = document.createElement('h2')
    const n7 = document.createTextNode('')
    n6.append(n7)
    n5.append(n6)
    const n8 = document.createElement('p')
    const n9 = document.createTextNode('')
    n8.append(n9)
    n5.append(n8)
    const n10 = document.createElement('ui-segmented-control')
    n10.setAttribute('data-part', "cta-download-platforms")
    n10.setAttribute('aria-label', "Platform")
    n10.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.choose($value) })
    const n11 = document.createElement('ui-segmented-control-indicator')
    n10.append(n11)
    const n12 = document.createComment('each')
    const n12list = keyed(n12, (x: any) => x.id, (x: any) => {
      const n13 = document.createElement('ui-segmented-control-item')
      const n14 = document.createTextNode('')
      n13.append(n14)
      const update = (next: any) => {
        x = next
        n14.data = text(x.label)
        if ('value' in n13) { const n13$value = x.id; queueMicrotask(() => { if ((n13 as any).value !== n13$value) (n13 as any).value = n13$value }) } else attr(n13, 'value', x.id)
      }
      update(x)
      return { node: n13, update }
    })
    n10.append(n12)
    n5.append(n10)
    const n15 = document.createElement('button')
    n15.setAttribute('type', "button")
    n15.setAttribute('data-slot', "cta-download-button")
    n15.addEventListener('click', () => controller.download())
    const n16 = document.createElement('i')
    n16.setAttribute('aria-hidden', "true")
    n15.append(n16)
    const n17 = document.createElement('span')
    n17.setAttribute('aria-live', "polite")
    const n18 = document.createTextNode('')
    n17.append(n18)
    n15.append(n17)
    n5.append(n15)
    const n19 = document.createElement('small')
    n19.setAttribute('data-slot', "cta-download-meta")
    const n20 = document.createTextNode('')
    n19.append(n20)
    const n21 = document.createComment('if')
    const n21show = toggle(n21, () => {
      const n22 = document.createElement('span')
      const n23 = document.createTextNode(" ")
      n22.append(n23)
      const n24 = document.createTextNode('')
      n22.append(n24)
      return { nodes: [n22], update: () => {
        n24.data = text(state.version)
      } }
    }, undefined)
    n19.append(n21)
    const n25 = document.createComment('if')
    const n25show = toggle(n25, () => {
      const n26 = document.createElement('span')
      const n27 = document.createTextNode(" · ")
      n26.append(n27)
      const n28 = document.createTextNode('')
      n26.append(n28)
      return { nodes: [n26], update: () => {
        n28.data = text(state.detail)
      } }
    }, undefined)
    n19.append(n25)
    n5.append(n19)
    n1.append(n5)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n4.data = text(state.mark)
      n7.data = text(state.heading)
      n9.data = text(state.subheading)
      n12list(state.platforms)
      if ('value' in n10) { const n10$value = state.platformPick; queueMicrotask(() => { if ((n10 as any).value !== n10$value) (n10 as any).value = n10$value }) } else attr(n10, 'value', state.platformPick)
      attr(n15, 'data-busy', state.busy ? '' : undefined)
      attr(n15, 'data-done', state.done ? '' : undefined)
      n18.data = text(state.label)
      n20.data = text(state.app)
      n21show(Boolean(state.version))
      n25show(Boolean(state.detail))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'cta-download', controller: controller, agent: {'actions':{'choose':'Choose the platform: pass its id.','download':'Start the download for the chosen platform.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineCtaDownload(tag = 'us-cta-download') {
  if (!customElements.get(tag)) customElements.define(tag, CtaDownloadElement)
}
