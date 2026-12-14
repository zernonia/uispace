// Generated from registry/cta-download/cta-download.spec.mjs: edit the spec, then run `pnpm generate`.
// A download call to action: choose the platform and the button fills like a progress bar before saying the download started, beside a floating app icon.
// <us-cta-download>: set `heading`, `subheading`, `app`, `version`, `platforms` as properties, listen for "download" (the event's detail).
import { createCtaDownload, type Platform } from '@uispace/core/blocks/cta-download'
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'

export class CtaDownloadElement extends HTMLElement {

  #given?: Node[]
  #controller = createCtaDownload({
    heading: undefined as unknown as string,
    subheading: undefined,
    app: undefined,
    version: undefined,
    platforms: [] as Platform[],
    onDownload: (detail) => this.dispatchEvent(new CustomEvent('download', { detail })),
  })
  #unsubscribe?: () => void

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
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "cta-download")
    n0.setAttribute('data-block', "")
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
    const n10 = document.createElement('div')
    n10.setAttribute('data-slot', "cta-download-platforms")
    n10.setAttribute('role', "radiogroup")
    n10.setAttribute('aria-label', "Platform")
    const n11 = document.createComment('each')
    const n11list = keyed(n11, (x: any) => x.id, (x: any) => {
      const n12 = document.createElement('button')
      n12.setAttribute('type', "button")
      n12.setAttribute('role', "radio")
      n12.addEventListener('click', () => controller.choose(x.id))
      const n13 = document.createTextNode('')
      n12.append(n13)
      const update = (next: any) => {
        x = next
        attr(n12, 'aria-checked', x.on ? 'true' : 'false')
        n13.data = text(x.label)
      }
      update(x)
      return { node: n12, update }
    })
    n10.append(n11)
    n5.append(n10)
    const n14 = document.createElement('button')
    n14.setAttribute('type', "button")
    n14.setAttribute('data-slot', "cta-download-button")
    n14.addEventListener('click', () => controller.download())
    const n15 = document.createElement('i')
    n15.setAttribute('aria-hidden', "true")
    n14.append(n15)
    const n16 = document.createElement('span')
    n16.setAttribute('aria-live', "polite")
    const n17 = document.createTextNode('')
    n16.append(n17)
    n14.append(n16)
    n5.append(n14)
    const n18 = document.createElement('small')
    n18.setAttribute('data-slot', "cta-download-meta")
    const n19 = document.createTextNode('')
    n18.append(n19)
    const n20 = document.createComment('if')
    const n20show = toggle(n20, () => {
      const n21 = document.createElement('span')
      const n22 = document.createTextNode(" ")
      n21.append(n22)
      const n23 = document.createTextNode('')
      n21.append(n23)
      return { nodes: [n21], update: () => {
        n23.data = text(state.version)
      } }
    }, undefined)
    n18.append(n20)
    const n24 = document.createComment('if')
    const n24show = toggle(n24, () => {
      const n25 = document.createElement('span')
      const n26 = document.createTextNode(" · ")
      n25.append(n26)
      const n27 = document.createTextNode('')
      n25.append(n27)
      return { nodes: [n25], update: () => {
        n27.data = text(state.detail)
      } }
    }, undefined)
    n18.append(n24)
    n5.append(n18)
    n1.append(n5)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      n4.data = text(state.mark)
      n7.data = text(state.heading)
      n9.data = text(state.subheading)
      n11list(state.platforms)
      attr(n14, 'data-busy', state.busy ? '' : undefined)
      attr(n14, 'data-done', state.done ? '' : undefined)
      n17.data = text(state.label)
      n19.data = text(state.app)
      n20show(Boolean(state.version))
      n24show(Boolean(state.detail))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    Reflect.set(root, Symbol.for('uispace'), { name: 'cta-download', controller: controller, agent: {'actions':{'choose':'Choose the platform: pass its id.','download':'Start the download for the chosen platform.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#controller.destroy()
  }
}

export function defineCtaDownload(tag = 'us-cta-download') {
  if (!customElements.get(tag)) customElements.define(tag, CtaDownloadElement)
}
