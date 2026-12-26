// Generated from registry/browser-tabs/browser-tabs.spec.mjs: edit the spec, then run `pnpm generate`.
// A browser’s tab strip: tabs squeeze in and out as they open and close, the active one joins the toolbar below, and the address follows it.
// <us-browser-tabs>: set `tabs` as properties, listen for "select" (the event's detail).
import { createBrowserTabs, type BrowserTab } from '@uispace/core/browser-tabs'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class BrowserTabsElement extends HTMLElement {

  #controller = createBrowserTabs({
    tabs: [] as BrowserTab[],
    onSelect: (detail) => this.dispatchEvent(new CustomEvent('select', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #tabs: BrowserTab[] = [] as BrowserTab[]
  get tabs(): BrowserTab[] { return this.#tabs }
  set tabs(value: BrowserTab[]) {
    this.#tabs = value
    this.#controller.setTabs(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "browser-tabs")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "browser-tabs-strip")
    const n2 = document.createElement('span')
    n2.setAttribute('data-slot', "browser-tabs-lights")
    n2.setAttribute('aria-hidden', "true")
    const n3 = document.createElement('i')
    n2.append(n3)
    const n4 = document.createElement('i')
    n2.append(n4)
    const n5 = document.createElement('i')
    n2.append(n5)
    n1.append(n2)
    const n6 = document.createElement('div')
    n6.setAttribute('data-slot', "browser-tabs-list")
    n6.setAttribute('role', "tablist")
    n6.setAttribute('aria-label', "Tabs")
    const n7 = document.createComment('each')
    const n7list = keyed(n7, (t: any) => t.id, (t: any) => {
      const n8 = document.createElement('div')
      n8.setAttribute('data-slot', "browser-tabs-tab")
      n8.setAttribute('role', "presentation")
      const n9 = document.createElement('button')
      n9.setAttribute('type', "button")
      n9.setAttribute('role', "tab")
      n9.setAttribute('aria-keyshortcuts', "Delete")
      n9.addEventListener('click', () => controller.select(t.id))
      const n10 = document.createElement('span')
      n10.setAttribute('data-slot', "browser-tabs-icon")
      n10.setAttribute('aria-hidden', "true")
      const n11 = document.createTextNode('')
      n10.append(n11)
      n9.append(n10)
      const n12 = document.createElement('span')
      n12.setAttribute('data-slot', "browser-tabs-title")
      const n13 = document.createTextNode('')
      n12.append(n13)
      n9.append(n12)
      n8.append(n9)
      const n14 = document.createElement('button')
      n14.setAttribute('type', "button")
      n14.setAttribute('data-slot', "browser-tabs-close")
      n14.setAttribute('tabindex', "-1")
      n14.setAttribute('aria-hidden', "true")
      n14.addEventListener('click', () => controller.close(t.id))
      const n15 = document.createTextNode("×")
      n14.append(n15)
      n8.append(n14)
      const update = (next: any) => {
        t = next
        attr(n8, 'data-id', t.id)
        attr(n8, 'data-active', t.on ? '' : undefined)
        n8.style.setProperty('--hue', text(t.hue))
        n8.style.setProperty('--i', text(t.i))
        attr(n9, 'aria-selected', t.on ? 'true' : 'false')
        attr(n9, 'tabindex', t.on ? 0 : -1)
        n11.data = text(t.initial)
        n13.data = text(t.title)
      }
      update(t)
      return { node: n8, update }
    })
    n6.append(n7)
    n1.append(n6)
    const n16 = document.createElement('button')
    n16.setAttribute('type', "button")
    n16.setAttribute('data-slot', "browser-tabs-new")
    n16.setAttribute('aria-label', "New tab")
    n16.addEventListener('click', () => controller.open())
    const n17 = document.createTextNode("+")
    n16.append(n17)
    n1.append(n16)
    n0.append(n1)
    const n18 = document.createElement('div')
    n18.setAttribute('data-slot', "browser-tabs-bar")
    const n19 = document.createElement('span')
    n19.setAttribute('data-slot', "browser-tabs-url")
    const n20 = document.createTextNode('')
    n19.append(n20)
    n18.append(n19)
    n0.append(n18)
    const n21 = document.createElement('div')
    n21.setAttribute('data-slot', "browser-tabs-page")
    n21.setAttribute('role', "tabpanel")
    const n22 = document.createComment('if')
    const n22show = toggle(n22, () => {
      const n23 = document.createElement('p')
      const n24 = document.createTextNode("No tabs open. Press + for one.")
      n23.append(n24)
      return { nodes: [n23], update: () => {
      } }
    }, () => {
      const n25 = document.createElement('p')
      const n26 = document.createElement('b')
      const n27 = document.createTextNode('')
      n26.append(n27)
      n25.append(n26)
      return { nodes: [n25], update: () => {
        n27.data = text(state.title)
      } }
    })
    n21.append(n22)
    n0.append(n21)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n7list(state.tabs)
      n20.data = text(state.url)
      n22show(Boolean(state.empty))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'browser-tabs', controller: controller, agent: {'actions':{'select':'Switch to a tab: pass its id.','close':'Close a tab: pass its id.','open':'Open a new tab.'}} })
    root.addEventListener('select', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineBrowserTabs(tag = 'us-browser-tabs') {
  if (!customElements.get(tag)) customElements.define(tag, BrowserTabsElement)
}
