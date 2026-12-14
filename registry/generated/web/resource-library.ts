// Generated from registry/resource-library/resource-library.spec.mjs: edit the spec, then run `pnpm generate`.
// Guides, videos and templates under tabs with a sliding indicator; switching tabs lets the cards go and the new ones rise in.
// <us-resource-library>: set `heading`, `subheading`, `resources` as properties, listen for "open" (the event's detail).
import { createResourceLibrary, type Resource } from '@uispace/core/blocks/resource-library'
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'

export class ResourceLibraryElement extends HTMLElement {

  #given?: Node[]
  #controller = createResourceLibrary({
    heading: undefined as unknown as string,
    subheading: undefined,
    resources: [] as Resource[],
    onOpen: (detail) => this.dispatchEvent(new CustomEvent('open', { detail })),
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

  #resources: Resource[] = [] as Resource[]
  get resources(): Resource[] { return this.#resources }
  set resources(value: Resource[]) {
    this.#resources = value
    this.#controller.setResources(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "resource-library")
    n0.setAttribute('data-block', "")
    root = n0
    const n1 = document.createElement('header')
    n1.setAttribute('data-slot', "block-head")
    const n2 = document.createElement('h2')
    const n3 = document.createTextNode('')
    n2.append(n3)
    n1.append(n2)
    const n4 = document.createElement('p')
    const n5 = document.createTextNode('')
    n4.append(n5)
    n1.append(n4)
    n0.append(n1)
    const n6 = document.createElement('div')
    n6.setAttribute('data-slot', "resource-library-tabs")
    n6.setAttribute('role', "tablist")
    n6.setAttribute('aria-label', "Kind")
    const n7 = document.createComment('each')
    const n7list = keyed(n7, (t: any) => t.id, (t: any) => {
      const n8 = document.createElement('button')
      n8.setAttribute('type', "button")
      n8.setAttribute('role', "tab")
      n8.addEventListener('click', () => controller.tab(t.id))
      const n9 = document.createTextNode('')
      n8.append(n9)
      const update = (next: any) => {
        t = next
        attr(n8, 'aria-selected', t.on ? 'true' : 'false')
        n9.data = text(t.label)
      }
      update(t)
      return { node: n8, update }
    })
    n6.append(n7)
    const n10 = document.createElement('span')
    n10.setAttribute('data-slot', "resource-library-pill")
    n10.setAttribute('aria-hidden', "true")
    n6.append(n10)
    n0.append(n6)
    const n11 = document.createElement('div')
    n11.setAttribute('data-slot', "resource-library-panel")
    n11.setAttribute('role', "tabpanel")
    const n12 = document.createElement('ul')
    n12.setAttribute('data-slot', "resource-library-grid")
    const n13 = document.createComment('each')
    const n13list = keyed(n13, (r: any) => r.key, (r: any) => {
      const n14 = document.createElement('li')
      n14.setAttribute('data-slot', "resource-library-card")
      const n15 = document.createElement('div')
      n15.setAttribute('data-slot', "resource-library-art")
      n15.setAttribute('aria-hidden', "true")
      const n16 = document.createComment('if')
      const n16show = toggle(n16, () => {
        const n17 = document.createElement('img')
        n17.setAttribute('data-slot', "resource-library-image")
        n17.setAttribute('alt', "")
        n17.setAttribute('draggable', "false")
        n17.setAttribute('decoding', "async")
        return { nodes: [n17], update: () => {
          attr(n17, 'src', r.image)
        } }
      }, undefined)
      n15.append(n16)
      const n18 = document.createElement('i')
      n15.append(n18)
      n14.append(n15)
      const n19 = document.createElement('small')
      const n20 = document.createTextNode('')
      n19.append(n20)
      const n21 = document.createTextNode(" · ")
      n19.append(n21)
      const n22 = document.createTextNode('')
      n19.append(n22)
      n14.append(n19)
      const n23 = document.createElement('h3')
      const n24 = document.createElement('button')
      n24.setAttribute('type', "button")
      n24.addEventListener('click', () => controller.open(r.id))
      const n25 = document.createTextNode('')
      n24.append(n25)
      n23.append(n24)
      n14.append(n23)
      const n26 = document.createElement('p')
      const n27 = document.createTextNode('')
      n26.append(n27)
      n14.append(n26)
      const update = (next: any) => {
        r = next
        attr(n14, 'data-kind', r.kindId)
        n14.style.setProperty('--hue', text(r.hue))
        n14.style.setProperty('--i', text(r.i))
        n16show(Boolean(r.image))
        n20.data = text(r.kind)
        n22.data = text(r.meta)
        n25.data = text(r.title)
        n27.data = text(r.text)
      }
      update(r)
      return { node: n14, update }
    })
    n12.append(n13)
    n11.append(n12)
    n0.append(n11)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      n3.data = text(state.heading)
      n5.data = text(state.subheading)
      n6.style.setProperty('--at', text(state.at))
      n6.style.setProperty('--n', text(state.count))
      n7list(state.tabs)
      n13list(state.cards)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    Reflect.set(root, Symbol.for('uispace'), { name: 'resource-library', controller: controller, agent: {'actions':{'tab':'Switch the kind of resource: pass the tab id.','open':'Open a resource: pass its id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#controller.destroy()
  }
}

export function defineResourceLibrary(tag = 'us-resource-library') {
  if (!customElements.get(tag)) customElements.define(tag, ResourceLibraryElement)
}
