// Generated from registry/resource-library/resource-library.spec.mjs: edit the spec, then run `pnpm generate`.
// Guides, videos and templates under tabs with a sliding indicator; switching tabs lets the cards go and the new ones rise in.
// <us-resource-library>: set `heading`, `subheading`, `resources` as properties, listen for "open" (the event's detail).
import { createResourceLibrary, type Resource } from '@uispace/core/blocks/resource-library'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import '@ui-sdk/web/tabs'

export class ResourceLibraryElement extends HTMLElement {

  #controller = createResourceLibrary({
    heading: undefined as unknown as string,
    subheading: undefined,
    resources: [] as Resource[],
    onOpen: (detail) => this.dispatchEvent(new CustomEvent('open', { detail })),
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

  #resources: Resource[] = [] as Resource[]
  get resources(): Resource[] { return this.#resources }
  set resources(value: Resource[]) {
    this.#resources = value
    this.#controller.setResources(value)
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
    n0.setAttribute('data-slot', "resource-library")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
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
    const n6 = document.createElement('ui-tabs')
    n6.setAttribute('data-part', "resource-library-root")
    n6.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.tab($value) })
    const n7 = document.createElement('ui-tabs-list')
    n7.setAttribute('data-part', "resource-library-tabs")
    n7.setAttribute('aria-label', "Kind")
    const n8 = document.createComment('each')
    const n8list = keyed(n8, (t: any) => t.id, (t: any) => {
      const n9 = document.createElement('ui-tabs-tab')
      const n9w = document.createElement('button')
      n9.append(n9w)
      const n10 = document.createTextNode('')
      n9w.append(n10)
      const update = (next: any) => {
        t = next
        n10.data = text(t.label)
        if ('value' in n9) { const n9$value = t.id; queueMicrotask(() => { if ((n9 as any).value !== n9$value) (n9 as any).value = n9$value }) } else attr(n9, 'value', t.id)
      }
      update(t)
      return { node: n9, update }
    })
    n7.append(n8)
    const n11 = document.createElement('ui-tabs-indicator')
    n7.append(n11)
    n6.append(n7)
    const n12 = document.createElement('ui-tabs-panel')
    n12.setAttribute('data-part', "resource-library-panel")
    const n13 = document.createElement('ul')
    n13.setAttribute('data-slot', "resource-library-grid")
    const n14 = document.createComment('each')
    const n14list = keyed(n14, (r: any) => r.key, (r: any) => {
      const n15 = document.createElement('li')
      n15.setAttribute('data-slot', "resource-library-card")
      const n16 = document.createElement('div')
      n16.setAttribute('data-slot', "resource-library-art")
      n16.setAttribute('aria-hidden', "true")
      const n17 = document.createComment('if')
      const n17show = toggle(n17, () => {
        const n18 = document.createElement('img')
        n18.setAttribute('data-slot', "resource-library-image")
        n18.setAttribute('alt', "")
        n18.setAttribute('draggable', "false")
        n18.setAttribute('decoding', "async")
        return { nodes: [n18], update: () => {
          attr(n18, 'src', r.image)
        } }
      }, undefined)
      n16.append(n17)
      const n19 = document.createElement('i')
      n16.append(n19)
      n15.append(n16)
      const n20 = document.createElement('small')
      const n21 = document.createTextNode('')
      n20.append(n21)
      const n22 = document.createTextNode(" · ")
      n20.append(n22)
      const n23 = document.createTextNode('')
      n20.append(n23)
      n15.append(n20)
      const n24 = document.createElement('h3')
      const n25 = document.createElement('button')
      n25.setAttribute('type', "button")
      n25.addEventListener('click', () => controller.open(r.id))
      const n26 = document.createTextNode('')
      n25.append(n26)
      n24.append(n25)
      n15.append(n24)
      const n27 = document.createElement('p')
      const n28 = document.createTextNode('')
      n27.append(n28)
      n15.append(n27)
      const update = (next: any) => {
        r = next
        attr(n15, 'data-kind', r.kindId)
        n15.style.setProperty('--hue', text(r.hue))
        n15.style.setProperty('--i', text(r.i))
        n17show(Boolean(r.image))
        n21.data = text(r.kind)
        n23.data = text(r.meta)
        n26.data = text(r.title)
        n28.data = text(r.text)
      }
      update(r)
      return { node: n15, update }
    })
    n13.append(n14)
    n12.append(n13)
    n6.append(n12)
    n0.append(n6)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n3.data = text(state.heading)
      n5.data = text(state.subheading)
      n7.style.setProperty('--n', text(state.count))
      n8list(state.tabs)
      n14list(state.cards)
      if ('value' in n12) { const n12$value = state.tabPick; queueMicrotask(() => { if ((n12 as any).value !== n12$value) (n12 as any).value = n12$value }) } else attr(n12, 'value', state.tabPick)
      if ('value' in n6) { const n6$value = state.tabPick; queueMicrotask(() => { if ((n6 as any).value !== n6$value) (n6 as any).value = n6$value }) } else attr(n6, 'value', state.tabPick)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'resource-library', controller: controller, agent: {'actions':{'tab':'Switch the kind of resource: pass the tab id.','open':'Open a resource: pass its id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineResourceLibrary(tag = 'us-resource-library') {
  if (!customElements.get(tag)) customElements.define(tag, ResourceLibraryElement)
}
