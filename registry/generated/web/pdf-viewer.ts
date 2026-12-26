// Generated from registry/pdf-viewer/pdf-viewer.spec.mjs: edit the spec, then run `pnpm generate`.
// Read a PDF in the page: thumbnails, zoom, search with every find marked, and text you can select. Draws only the pages near you.
// <us-pdf-viewer>: set `src`, `name`, `page`, `height`, `thumbnails`, `worker` as properties, listen for "pagechange", "opened" (the event's detail).
import { createPdfViewer } from '@uispace/core/pdf-viewer'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class PdfViewerElement extends HTMLElement {

  #controller = createPdfViewer({
    src: undefined as unknown as string | Uint8Array | ArrayBuffer,
    name: undefined,
    page: undefined,
    height: undefined,
    thumbnails: undefined,
    worker: undefined,
    onPageChange: (detail) => this.dispatchEvent(new CustomEvent('pagechange', { detail })),
    onLoad: (detail) => this.dispatchEvent(new CustomEvent('opened', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #src: string | Uint8Array | ArrayBuffer = undefined as unknown as string | Uint8Array | ArrayBuffer
  get src(): string | Uint8Array | ArrayBuffer { return this.#src }
  set src(value: string | Uint8Array | ArrayBuffer) {
    this.#src = value
    this.#controller.setSrc(value)
  }

  #name?: string
  get name(): string | undefined { return this.#name }
  set name(value: string | undefined) {
    this.#name = value
    this.#controller.setName(value)
  }

  #page?: number
  get page(): number | undefined { return this.#page }
  set page(value: number | undefined) {
    this.#page = value
    this.#controller.setPage(value)
  }

  #height?: number
  get height(): number | undefined { return this.#height }
  set height(value: number | undefined) {
    this.#height = value
    this.#controller.setHeight(value)
  }

  #thumbnails?: boolean
  get thumbnails(): boolean | undefined { return this.#thumbnails }
  set thumbnails(value: boolean | undefined) {
    this.#thumbnails = value
    this.#controller.setThumbnails(value)
  }

  #worker?: string
  get worker(): string | undefined { return this.#worker }
  set worker(value: string | undefined) {
    this.#worker = value
    this.#controller.setWorker(value)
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
    n0.setAttribute('data-slot', "pdf-viewer")
    n0.setAttribute('role', "group")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "pdf-viewer-bar")
    const n2 = document.createElement('button')
    n2.setAttribute('type', "button")
    n2.setAttribute('data-slot', "pdf-viewer-tool")
    n2.setAttribute('aria-label', "Thumbnails")
    n2.addEventListener('click', () => controller.toggleThumbnails())
    const n3 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n3.setAttribute('viewBox', "0 0 16 16")
    n3.setAttribute('aria-hidden', "true")
    const n4 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n4.setAttribute('d', "M3.500 2.500h9a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1Z")
    n3.append(n4)
    const n5 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n5.setAttribute('d', "M6 2.500v11")
    n3.append(n5)
    n2.append(n3)
    n1.append(n2)
    const n6 = document.createElement('b')
    n6.setAttribute('data-slot', "pdf-viewer-name")
    const n7 = document.createTextNode('')
    n6.append(n7)
    n1.append(n6)
    const n8 = document.createElement('span')
    n8.setAttribute('data-slot', "pdf-viewer-pager")
    const n9 = document.createElement('button')
    n9.setAttribute('type', "button")
    n9.setAttribute('data-slot', "pdf-viewer-tool")
    n9.setAttribute('aria-label', "Previous page")
    n9.addEventListener('click', () => controller.turn(-1))
    const n10 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n10.setAttribute('viewBox', "0 0 16 16")
    n10.setAttribute('aria-hidden', "true")
    const n11 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n11.setAttribute('d', "m4.500 9.500 3.500-3.500 3.500 3.500")
    n10.append(n11)
    n9.append(n10)
    n8.append(n9)
    const n12 = document.createElement('input')
    n12.setAttribute('data-slot', "pdf-viewer-number")
    n12.setAttribute('type', "text")
    n12.setAttribute('inputmode', "numeric")
    n12.setAttribute('aria-label', "Page")
    n12.setAttribute('autocomplete', "off")
    n8.append(n12)
    const n13 = document.createElement('span')
    n13.setAttribute('data-slot', "pdf-viewer-total")
    const n14 = document.createTextNode("of ")
    n13.append(n14)
    const n15 = document.createTextNode('')
    n13.append(n15)
    n8.append(n13)
    const n16 = document.createElement('button')
    n16.setAttribute('type', "button")
    n16.setAttribute('data-slot', "pdf-viewer-tool")
    n16.setAttribute('aria-label', "Next page")
    n16.addEventListener('click', () => controller.turn(1))
    const n17 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n17.setAttribute('viewBox', "0 0 16 16")
    n17.setAttribute('aria-hidden', "true")
    const n18 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n18.setAttribute('d', "m4.500 6.500 3.500 3.500 3.500-3.500")
    n17.append(n18)
    n16.append(n17)
    n8.append(n16)
    n1.append(n8)
    const n19 = document.createElement('span')
    n19.setAttribute('data-slot', "pdf-viewer-zoom")
    const n20 = document.createElement('button')
    n20.setAttribute('type', "button")
    n20.setAttribute('data-slot', "pdf-viewer-tool")
    n20.setAttribute('aria-label', "Further away")
    n20.addEventListener('click', () => controller.zoom(-1))
    const n21 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n21.setAttribute('viewBox', "0 0 16 16")
    n21.setAttribute('aria-hidden', "true")
    const n22 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n22.setAttribute('d', "M3.500 8h9")
    n21.append(n22)
    n20.append(n21)
    n19.append(n20)
    const n23 = document.createElement('button')
    n23.setAttribute('type', "button")
    n23.setAttribute('data-slot', "pdf-viewer-percent")
    n23.setAttribute('aria-label', "Fit the width")
    n23.addEventListener('click', () => controller.fitWidth())
    const n24 = document.createTextNode('')
    n23.append(n24)
    n19.append(n23)
    const n25 = document.createElement('button')
    n25.setAttribute('type', "button")
    n25.setAttribute('data-slot', "pdf-viewer-tool")
    n25.setAttribute('aria-label', "Closer")
    n25.addEventListener('click', () => controller.zoom(1))
    const n26 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n26.setAttribute('viewBox', "0 0 16 16")
    n26.setAttribute('aria-hidden', "true")
    const n27 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n27.setAttribute('d', "M3.500 8h9")
    n26.append(n27)
    const n28 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n28.setAttribute('d', "M8 3.500v9")
    n26.append(n28)
    n25.append(n26)
    n19.append(n25)
    n1.append(n19)
    const n29 = document.createElement('button')
    n29.setAttribute('type', "button")
    n29.setAttribute('data-slot', "pdf-viewer-tool")
    n29.setAttribute('aria-label', "Search")
    n29.addEventListener('click', () => controller.toggleSearch())
    const n30 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n30.setAttribute('viewBox', "0 0 16 16")
    n30.setAttribute('aria-hidden', "true")
    const n31 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n31.setAttribute('d', "M7 2.500a4.500 4.500 0 1 0 0 9 4.500 4.500 0 0 0 0-9Z")
    n30.append(n31)
    const n32 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n32.setAttribute('d', "m10.300 10.300 3.200 3.200")
    n30.append(n32)
    n29.append(n30)
    n1.append(n29)
    const n33 = document.createElement('button')
    n33.setAttribute('type', "button")
    n33.setAttribute('data-slot', "pdf-viewer-tool")
    n33.setAttribute('aria-label', "Download")
    n33.addEventListener('click', () => controller.download())
    const n34 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n34.setAttribute('viewBox', "0 0 16 16")
    n34.setAttribute('aria-hidden', "true")
    const n35 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n35.setAttribute('d', "M8 2.500v8")
    n34.append(n35)
    const n36 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n36.setAttribute('d', "M4.500 7 8 10.500 11.500 7")
    n34.append(n36)
    const n37 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n37.setAttribute('d', "M3 13.500h10")
    n34.append(n37)
    n33.append(n34)
    n1.append(n33)
    n0.append(n1)
    const n38 = document.createElement('div')
    n38.setAttribute('data-slot', "pdf-viewer-body")
    const n39 = document.createComment('if')
    const n39show = toggle(n39, () => {
      const n40 = document.createElement('nav')
      n40.setAttribute('data-slot', "pdf-viewer-thumbs")
      n40.setAttribute('aria-label', "Pages")
      const n41 = document.createComment('each')
      const n41list = keyed(n41, (t: any) => t.id, (t: any) => {
        const n42 = document.createElement('button')
        n42.setAttribute('type', "button")
        n42.setAttribute('data-slot', "pdf-viewer-thumb")
        n42.addEventListener('click', () => controller.goTo(t.n))
        const n43 = document.createElement('canvas')
        n43.setAttribute('aria-hidden', "true")
        n42.append(n43)
        const n44 = document.createElement('span')
        n44.setAttribute('aria-hidden', "true")
        const n45 = document.createTextNode('')
        n44.append(n45)
        n42.append(n44)
        const n46 = document.createComment('if')
        const n46show = toggle(n46, () => {
          const n47 = document.createElement('i')
          n47.setAttribute('aria-hidden', "true")
          const n48 = document.createTextNode('')
          n47.append(n48)
          return { nodes: [n47], update: () => {
            n48.data = text(t.found)
          } }
        }, undefined)
        n42.append(n46)
        const update = (next: any) => {
          t = next
          attr(n42, 'data-n', t.n)
          attr(n42, 'aria-label', t.label)
          attr(n42, 'aria-current', t.on ? 'page' : undefined)
          n42.style.setProperty('--ratio', text(t.ratio))
          n45.data = text(t.n)
          n46show(Boolean(t.found))
        }
        update(t)
        return { node: n42, update }
      })
      n40.append(n41)
      return { nodes: [n40], update: () => {
        n41list(state.thumbs)
      } }
    }, undefined)
    n38.append(n39)
    const n49 = document.createElement('div')
    n49.setAttribute('data-slot', "pdf-viewer-view")
    n49.setAttribute('tabindex', "0")
    n49.setAttribute('role', "region")
    n49.setAttribute('aria-label', "Document")
    const n50 = document.createComment('each')
    const n50list = keyed(n50, (p: any) => p.id, (p: any) => {
      const n51 = document.createElement('div')
      n51.setAttribute('data-slot', "pdf-viewer-page")
      n51.setAttribute('role', "group")
      const n52 = document.createElement('canvas')
      n52.setAttribute('aria-hidden', "true")
      n51.append(n52)
      const n53 = document.createElement('div')
      n53.setAttribute('data-slot', "pdf-viewer-marks")
      n53.setAttribute('aria-hidden', "true")
      n51.append(n53)
      const n54 = document.createElement('div')
      n54.setAttribute('data-slot', "pdf-viewer-text")
      n51.append(n54)
      const update = (next: any) => {
        p = next
        attr(n51, 'data-n', p.n)
        attr(n51, 'aria-label', p.label)
        n51.style.setProperty('--w', text(p.w))
        n51.style.setProperty('--h', text(p.h))
      }
      update(p)
      return { node: n51, update }
    })
    n49.append(n50)
    const n55 = document.createComment('if')
    const n55show = toggle(n55, () => {
      const n56 = document.createElement('p')
      n56.setAttribute('data-slot', "pdf-viewer-wait")
      n56.setAttribute('role', "status")
      const n57 = document.createTextNode('')
      n56.append(n57)
      return { nodes: [n56], update: () => {
        n57.data = text(state.message)
      } }
    }, undefined)
    n49.append(n55)
    n38.append(n49)
    const n58 = document.createComment('if')
    const n58show = toggle(n58, () => {
      const n59 = document.createElement('div')
      n59.setAttribute('data-slot', "pdf-viewer-search")
      n59.setAttribute('role', "search")
      const n60 = document.createElement('input')
      n60.setAttribute('data-slot', "pdf-viewer-find")
      n60.setAttribute('type', "text")
      n60.setAttribute('aria-label', "Find in the document")
      n60.setAttribute('placeholder', "Find in the document")
      n60.setAttribute('autocomplete', "off")
      n59.append(n60)
      const n61 = document.createElement('span')
      n61.setAttribute('data-slot', "pdf-viewer-found")
      n61.setAttribute('role', "status")
      const n62 = document.createTextNode('')
      n61.append(n62)
      n59.append(n61)
      const n63 = document.createElement('button')
      n63.setAttribute('type', "button")
      n63.setAttribute('data-slot', "pdf-viewer-tool")
      n63.setAttribute('aria-label', "Previous find")
      n63.addEventListener('click', () => controller.next(-1))
      const n64 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n64.setAttribute('viewBox', "0 0 16 16")
      n64.setAttribute('aria-hidden', "true")
      const n65 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n65.setAttribute('d', "m4.500 9.500 3.500-3.500 3.500 3.500")
      n64.append(n65)
      n63.append(n64)
      n59.append(n63)
      const n66 = document.createElement('button')
      n66.setAttribute('type', "button")
      n66.setAttribute('data-slot', "pdf-viewer-tool")
      n66.setAttribute('aria-label', "Next find")
      n66.addEventListener('click', () => controller.next(1))
      const n67 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n67.setAttribute('viewBox', "0 0 16 16")
      n67.setAttribute('aria-hidden', "true")
      const n68 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n68.setAttribute('d', "m4.500 6.500 3.500 3.500 3.500-3.500")
      n67.append(n68)
      n66.append(n67)
      n59.append(n66)
      const n69 = document.createElement('button')
      n69.setAttribute('type', "button")
      n69.setAttribute('data-slot', "pdf-viewer-tool")
      n69.setAttribute('aria-label', "Close the search")
      n69.addEventListener('click', () => controller.toggleSearch())
      const n70 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n70.setAttribute('viewBox', "0 0 16 16")
      n70.setAttribute('aria-hidden', "true")
      const n71 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n71.setAttribute('d', "m4 4 8 8")
      n70.append(n71)
      const n72 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n72.setAttribute('d', "m12 4-8 8")
      n70.append(n72)
      n69.append(n70)
      n59.append(n69)
      return { nodes: [n59], update: () => {
        n62.data = text(state.found)
        n63.toggleAttribute('disabled', Boolean(!state.hasHits))
        n66.toggleAttribute('disabled', Boolean(!state.hasHits))
      } }
    }, undefined)
    n38.append(n58)
    n0.append(n38)
    const update = () => {
      state = controller.getState()
      attr(n0, 'aria-label', state.label)
      attr(n0, 'data-status', state.status)
      attr(n0, 'class', (this.className || undefined))
      n0.style.setProperty('--height', text(state.height))
      attr(n2, 'aria-pressed', state.side ? 'true' : 'false')
      n7.data = text(state.label)
      n9.toggleAttribute('disabled', Boolean(state.first))
      n15.data = text(state.total)
      n16.toggleAttribute('disabled', Boolean(state.last))
      n20.toggleAttribute('disabled', Boolean(!state.canOut))
      attr(n23, 'data-on', state.fitted ? '' : undefined)
      n24.data = text(state.percent)
      n25.toggleAttribute('disabled', Boolean(!state.canIn))
      attr(n29, 'aria-pressed', state.finding ? 'true' : 'false')
      n39show(Boolean(state.side))
      n50list(state.pages)
      n55show(Boolean(state.status !== 'ready'))
      n58show(Boolean(state.finding))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'pdf-viewer', controller: controller, agent: {'actions':{'goTo':'Go to a page: pass its number.','turn':'Go on or back by a number of pages.','find':'Find words in the whole document.','next':'Go to the next find; -1 for the one before.','zoom':'Closer or further: pass 1 or -1.','fitWidth':'Make the page as wide as the frame.','download':'Save the document.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function definePdfViewer(tag = 'us-pdf-viewer') {
  if (!customElements.get(tag)) customElements.define(tag, PdfViewerElement)
}
