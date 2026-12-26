// Generated from registry/features-tabs/features-tabs.spec.mjs: edit the spec, then run `pnpm generate`.
// Features as tabs with a preview beside them; it moves on by itself, a bar filling under the current tab, and pauses while you look.
// <us-features-tabs>: set `title`, `subtitle`, `items`, `interval` as properties, listen for  (the event's detail).
import { createFeaturesTabs, type FeatureTab } from '@uispace/core/blocks/features-tabs'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class FeaturesTabsElement extends HTMLElement {

  #controller = createFeaturesTabs({
    title: undefined as unknown as string,
    subtitle: undefined,
    items: [] as FeatureTab[],
    interval: undefined,
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #title: string = undefined as unknown as string
  get title(): string { return this.#title }
  set title(value: string) {
    this.#title = value
    this.#controller.setTitle(value)
  }

  #subtitle?: string
  get subtitle(): string | undefined { return this.#subtitle }
  set subtitle(value: string | undefined) {
    this.#subtitle = value
    this.#controller.setSubtitle(value)
  }

  #items: FeatureTab[] = [] as FeatureTab[]
  get items(): FeatureTab[] { return this.#items }
  set items(value: FeatureTab[]) {
    this.#items = value
    this.#controller.setItems(value)
  }

  #interval?: number
  get interval(): number | undefined { return this.#interval }
  set interval(value: number | undefined) {
    this.#interval = value
    this.#controller.setInterval(value)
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
    n0.setAttribute('data-slot', "features-tabs")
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
    const n6 = document.createElement('div')
    n6.setAttribute('data-slot', "features-tabs-layout")
    const n7 = document.createElement('div')
    n7.setAttribute('data-slot', "features-tabs-list")
    n7.setAttribute('role', "tablist")
    n7.setAttribute('aria-label', "Features")
    n7.setAttribute('aria-orientation', "vertical")
    const n8 = document.createComment('each')
    const n8list = keyed(n8, (t: any) => t.id, (t: any) => {
      const n9 = document.createElement('button')
      n9.setAttribute('type', "button")
      n9.setAttribute('role', "tab")
      n9.setAttribute('data-slot', "features-tabs-tab")
      n9.addEventListener('click', () => controller.select(t.id))
      const n10 = document.createElement('span')
      n10.setAttribute('data-slot', "features-tabs-icon")
      n10.setAttribute('aria-hidden', "true")
      const n11 = document.createTextNode('')
      n10.append(n11)
      n9.append(n10)
      const n12 = document.createElement('span')
      n12.setAttribute('data-slot', "features-tabs-copy")
      const n13 = document.createElement('strong')
      const n14 = document.createTextNode('')
      n13.append(n14)
      n12.append(n13)
      const n15 = document.createElement('span')
      const n16 = document.createTextNode('')
      n15.append(n16)
      n12.append(n15)
      n9.append(n12)
      const n17 = document.createElement('i')
      n17.setAttribute('data-slot', "features-tabs-progress")
      n17.setAttribute('aria-hidden', "true")
      n9.append(n17)
      const update = (next: any) => {
        t = next
        attr(n9, 'data-id', t.id)
        attr(n9, 'aria-selected', t.active ? 'true' : 'false')
        attr(n9, 'tabindex', t.active ? 0 : -1)
        n11.data = text(t.icon)
        n14.data = text(t.title)
        n16.data = text(t.text)
      }
      update(t)
      return { node: n9, update }
    })
    n7.append(n8)
    n6.append(n7)
    const n18 = document.createElement('div')
    n18.setAttribute('data-slot', "features-tabs-stage")
    const n19 = document.createComment('each')
    const n19list = keyed(n19, (t: any) => t.id, (t: any) => {
      const n20 = document.createElement('div')
      n20.setAttribute('role', "tabpanel")
      n20.setAttribute('data-slot', "features-tabs-panel")
      n20.setAttribute('tabindex', "0")
      const n21 = document.createComment('if')
      const n21show = toggle(n21, () => {
        const n22 = document.createElement('img')
        n22.setAttribute('data-slot', "features-tabs-image")
        n22.setAttribute('alt', "")
        n22.setAttribute('draggable', "false")
        n22.setAttribute('decoding', "async")
        return { nodes: [n22], update: () => {
          attr(n22, 'src', t.image)
        } }
      }, () => {
        const n23 = document.createElement('div')
        n23.setAttribute('data-slot', "features-tabs-art")
        n23.setAttribute('aria-hidden', "true")
        const n24 = document.createElement('span')
        const n25 = document.createTextNode('')
        n24.append(n25)
        n23.append(n24)
        const n26 = document.createElement('i')
        n23.append(n26)
        const n27 = document.createElement('i')
        n23.append(n27)
        const n28 = document.createElement('i')
        n23.append(n28)
        return { nodes: [n23], update: () => {
          n25.data = text(t.icon)
        } }
      })
      n20.append(n21)
      const n29 = document.createElement('h3')
      const n30 = document.createTextNode('')
      n29.append(n30)
      n20.append(n29)
      const n31 = document.createElement('ul')
      const n32 = document.createComment('each')
      const n32list = keyed(n32, (p: any) => p.id, (p: any) => {
        const n33 = document.createElement('li')
        const n34 = document.createTextNode('')
        n33.append(n34)
        const update = (next: any) => {
          p = next
          n34.data = text(p.text)
        }
        update(p)
        return { node: n33, update }
      })
      n31.append(n32)
      n20.append(n31)
      const update = (next: any) => {
        t = next
        attr(n20, 'data-active', t.active ? '' : undefined)
        attr(n20, 'aria-label', t.title)
        n21show(Boolean(t.image))
        n30.data = text(t.title)
        n32list(t.points)
      }
      update(t)
      return { node: n20, update }
    })
    n18.append(n19)
    n6.append(n18)
    n0.append(n6)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'data-paused', state.paused ? '' : undefined)
      attr(n0, 'data-auto', state.auto ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n0.style.setProperty('--duration', text(state.duration))
      n3.data = text(state.title)
      n5.data = text(state.subtitle)
      n8list(state.items)
      n19list(state.items)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'features-tabs', controller: controller, agent: {'actions':{'select':'Show one tab: pass its id. This stops the rotation.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineFeaturesTabs(tag = 'us-features-tabs') {
  if (!customElements.get(tag)) customElements.define(tag, FeaturesTabsElement)
}
