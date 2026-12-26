// Generated from registry/app-launcher/app-launcher.spec.mjs: edit the spec, then run `pnpm generate`.
// A desktop: apps in a dock open their window, and a radial menu holds quick actions.
// <us-app-launcher>: set `heading`, `subheading`, `apps`, `actions` as properties, listen for "open" (the event's detail).
import { createAppLauncher, type DockItem, type RadialItem } from '@uispace/core/blocks/app-launcher'
import { attr, text, toggle } from '@uispace/web/render'
import { defineRadialMenu } from './radial-menu'
import { defineDock } from './dock'

export class AppLauncherElement extends HTMLElement {

  #controller = createAppLauncher({
    heading: undefined,
    subheading: undefined,
    apps: [] as DockItem[],
    actions: [] as RadialItem[],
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

  #apps: DockItem[] = [] as DockItem[]
  get apps(): DockItem[] { return this.#apps }
  set apps(value: DockItem[]) {
    this.#apps = value
    this.#controller.setApps(value)
  }

  #actions: RadialItem[] = [] as RadialItem[]
  get actions(): RadialItem[] { return this.#actions }
  set actions(value: RadialItem[]) {
    this.#actions = value
    this.#controller.setActions(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineRadialMenu()
    defineDock()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "app-launcher")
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
    n7.setAttribute('data-slot', "app-launcher-desk")
    const n8 = document.createComment('if')
    const n8show = toggle(n8, () => {
      const n9 = document.createElement('div')
      n9.setAttribute('data-slot', "app-launcher-window")
      n9.setAttribute('role', "dialog")
      const n10 = document.createElement('header')
      const n11 = document.createElement('button')
      n11.setAttribute('type', "button")
      n11.setAttribute('aria-label', "Close")
      n11.addEventListener('click', () => controller.close())
      n10.append(n11)
      const n12 = document.createElement('i')
      n10.append(n12)
      const n13 = document.createElement('i')
      n10.append(n13)
      const n14 = document.createElement('b')
      const n15 = document.createTextNode('')
      n14.append(n15)
      n10.append(n14)
      n9.append(n10)
      const n16 = document.createElement('div')
      const n17 = document.createElement('span')
      n17.setAttribute('aria-hidden', "true")
      const n18 = document.createTextNode('')
      n17.append(n18)
      n16.append(n17)
      const n19 = document.createElement('p')
      const n20 = document.createTextNode('')
      n19.append(n20)
      const n21 = document.createTextNode(" is open.")
      n19.append(n21)
      n16.append(n19)
      n9.append(n16)
      return { nodes: [n9], update: () => {
        attr(n9, 'aria-label', state.title)
        n9.style.setProperty('--app', text(state.color))
        n15.data = text(state.title)
        n18.data = text(state.icon)
        n20.data = text(state.title)
      } }
    }, undefined)
    n7.append(n8)
    const n22 = document.createElement('div')
    n22.setAttribute('data-slot', "app-launcher-menu")
    const n23 = document.createElement('us-radial-menu') as any
    n23.addEventListener('select', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.action($event.item.label) })
    n22.append(n23)
    const n24 = document.createElement('small')
    n24.setAttribute('aria-live', "polite")
    const n25 = document.createTextNode('')
    n24.append(n25)
    n22.append(n24)
    n7.append(n22)
    const n26 = document.createElement('us-dock') as any
    n26.addEventListener('select', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.open($event.item.id) })
    n7.append(n26)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      n8show(Boolean(state.open))
      if (n23.items !== (state.actions)) n23.items = state.actions
      n25.data = text(state.last)
      if (n26.items !== (state.apps)) n26.items = state.apps
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'app-launcher', controller: controller, agent: {'actions':{'open':'Open an app window: pass the app id.','close':'Close the open window.','action':'Run a quick action from the radial menu: pass its label.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineAppLauncher(tag = 'us-app-launcher') {
  if (!customElements.get(tag)) customElements.define(tag, AppLauncherElement)
}
