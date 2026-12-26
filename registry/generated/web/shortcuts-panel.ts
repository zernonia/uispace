// Generated from registry/shortcuts-panel/shortcuts-panel.spec.mjs: edit the spec, then run `pnpm generate`.
// Keyboard shortcuts, searchable, with a macOS / Windows switch that rewrites the keys.
// <us-shortcuts-panel>: set `heading`, `subheading`, `groups`, `platform` as properties, listen for "platformchange" (the event's detail).
import { createShortcutsPanel, type ShortcutGroup } from '@uispace/core/blocks/shortcuts-panel'
import { attr, text, toggle } from '@uispace/web/render'
import { defineKbd } from './kbd'
import { defineToggleGroup } from './toggle-group'
import { defineShortcutList } from './shortcut-list'

export class ShortcutsPanelElement extends HTMLElement {

  #controller = createShortcutsPanel({
    heading: undefined,
    subheading: undefined,
    groups: [] as ShortcutGroup[],
    platform: undefined,
    onPlatformChange: (detail) => this.dispatchEvent(new CustomEvent('platformchange', { detail })),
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

  #groups: ShortcutGroup[] = [] as ShortcutGroup[]
  get groups(): ShortcutGroup[] { return this.#groups }
  set groups(value: ShortcutGroup[]) {
    this.#groups = value
    this.#controller.setGroups(value)
  }

  #platform?: 'mac' | 'windows'
  get platform(): 'mac' | 'windows' | undefined { return this.#platform }
  set platform(value: 'mac' | 'windows' | undefined) {
    this.#platform = value
    this.#controller.setPlatform(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineKbd()
    defineToggleGroup()
    defineShortcutList()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "shortcuts-panel")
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
    n7.setAttribute('data-slot', "shortcuts-panel-bar")
    const n8 = document.createElement('p')
    const n9 = document.createTextNode("Open this anytime with ")
    n8.append(n9)
    const n10 = document.createElement('us-kbd') as any
    n8.append(n10)
    n7.append(n8)
    const n11 = document.createElement('us-toggle-group') as any
    n11.addEventListener('valuechange', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.platform($event.value) })
    n7.append(n11)
    n0.append(n7)
    const n12 = document.createElement('us-shortcut-list') as any
    n12.placeholder = "Search shortcuts"
    n0.append(n12)
    const n13 = document.createElement('p')
    n13.setAttribute('data-slot', "block-note")
    const n14 = document.createTextNode('')
    n13.append(n14)
    n0.append(n13)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      if (n10.keys !== (state.hint)) n10.keys = state.hint
      if (n11.items !== (state.platforms)) n11.items = state.platforms
      if (n11.value !== (state.value)) n11.value = state.value
      if (n12.groups !== (state.groups)) n12.groups = state.groups
      n14.data = text(state.count)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'shortcuts-panel', controller: controller, agent: {'actions':{'platform':'Show the keys for a platform: pass [\'mac\'] or [\'windows\'].'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineShortcutsPanel(tag = 'us-shortcuts-panel') {
  if (!customElements.get(tag)) customElements.define(tag, ShortcutsPanelElement)
}
