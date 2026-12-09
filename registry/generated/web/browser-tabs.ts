// Generated from registry/browser-tabs/browser-tabs.spec.mjs: edit the spec, then run `pnpm generate`.
// A browser’s tab strip: tabs squeeze in and out as they open and close, the active one joins the toolbar below, and the address follows it.
// <uv-browser-tabs>: set `tabs` as properties, listen for "select" (the event's detail).
import { createBrowserTabs, type BrowserTab } from '@uiverse/core/browser-tabs'
import { attr, keyed, slotted, text, toggle } from '@uiverse/web/render'

export class BrowserTabsElement extends HTMLElement {

  #given?: Node[]
  #controller = createBrowserTabs({
    tabs: [] as BrowserTab[],
    onSelect: (detail) => this.dispatchEvent(new CustomEvent('select', { detail })),
  })
  #unsubscribe?: () => void

  #tabs: BrowserTab[] = [] as BrowserTab[]
  get tabs(): BrowserTab[] { return this.#tabs }
  set tabs(value: BrowserTab[]) {
    this.#tabs = value
    this.#controller.setTabs(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "browser-tabs")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "browser-tabs-strip")
    n1.setAttribute('role', "tablist")
    n1.setAttribute('aria-label', "Tabs")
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
    const n6 = document.createComment('each')
    const n6list = keyed(n6, (t: any) => t.id, (t: any) => {
      const n7 = document.createElement('div')
      n7.setAttribute('data-slot', "browser-tabs-tab")
      const n8 = document.createElement('button')
      n8.setAttribute('type', "button")
      n8.setAttribute('role', "tab")
      n8.addEventListener('click', () => controller.select(t.id))
      const n9 = document.createElement('span')
      n9.setAttribute('data-slot', "browser-tabs-icon")
      n9.setAttribute('aria-hidden', "true")
      const n10 = document.createTextNode('')
      n9.append(n10)
      n8.append(n9)
      const n11 = document.createElement('span')
      n11.setAttribute('data-slot', "browser-tabs-title")
      const n12 = document.createTextNode('')
      n11.append(n12)
      n8.append(n11)
      n7.append(n8)
      const n13 = document.createElement('button')
      n13.setAttribute('type', "button")
      n13.setAttribute('data-slot', "browser-tabs-close")
      n13.addEventListener('click', () => controller.close(t.id))
      const n14 = document.createTextNode("×")
      n13.append(n14)
      n7.append(n13)
      const update = (next: any) => {
        t = next
        attr(n7, 'data-active', t.on ? '' : undefined)
        n7.style.setProperty('--hue', text(t.hue))
        n7.style.setProperty('--i', text(t.i))
        attr(n8, 'aria-selected', t.on ? 'true' : 'false')
        n10.data = text(t.initial)
        n12.data = text(t.title)
        attr(n13, 'aria-label', t.closeLabel)
      }
      update(t)
      return { node: n7, update }
    })
    n1.append(n6)
    const n15 = document.createElement('button')
    n15.setAttribute('type', "button")
    n15.setAttribute('data-slot', "browser-tabs-new")
    n15.setAttribute('aria-label', "New tab")
    n15.addEventListener('click', () => controller.open())
    const n16 = document.createTextNode("+")
    n15.append(n16)
    n1.append(n15)
    n0.append(n1)
    const n17 = document.createElement('div')
    n17.setAttribute('data-slot', "browser-tabs-bar")
    const n18 = document.createElement('span')
    n18.setAttribute('data-slot', "browser-tabs-url")
    const n19 = document.createTextNode('')
    n18.append(n19)
    n17.append(n18)
    n0.append(n17)
    const n20 = document.createElement('div')
    n20.setAttribute('data-slot', "browser-tabs-page")
    n20.setAttribute('role', "tabpanel")
    const n21 = document.createComment('if')
    const n21show = toggle(n21, () => {
      const n22 = document.createElement('p')
      const n23 = document.createTextNode("No tabs open. Press + for one.")
      n22.append(n23)
      return { nodes: [n22], update: () => {
      } }
    }, () => {
      const n24 = document.createElement('p')
      const n25 = document.createElement('b')
      const n26 = document.createTextNode('')
      n25.append(n26)
      n24.append(n25)
      return { nodes: [n24], update: () => {
        n26.data = text(state.title)
      } }
    })
    n20.append(n21)
    n0.append(n20)
    const update = () => {
      state = controller.getState()
      n6list(state.tabs)
      n19.data = text(state.url)
      n21show(Boolean(state.empty))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#controller.destroy()
  }
}

export function defineBrowserTabs(tag = 'uv-browser-tabs') {
  if (!customElements.get(tag)) customElements.define(tag, BrowserTabsElement)
}
