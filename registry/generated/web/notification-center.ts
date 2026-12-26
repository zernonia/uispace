// Generated from registry/notification-center/notification-center.spec.mjs: edit the spec, then run `pnpm generate`.
// A notification centre: All and Unread tabs with counts, the list (open marks read, dismiss removes), Mark all read, and preferences.
// <us-notification-center>: set `heading`, `subheading`, `items`, `groups` as properties, listen for "open" (the event's detail).
import { createNotificationCenter, type Notice, type SettingsGroup } from '@uispace/core/blocks/notification-center'
import { attr, text, toggle } from '@uispace/web/render'
import { definePillTabs } from './pill-tabs'
import { defineNotificationList } from './notification-list'
import { defineSettingsList } from './settings-list'

export class NotificationCenterElement extends HTMLElement {

  #controller = createNotificationCenter({
    heading: undefined,
    subheading: undefined,
    items: [] as Notice[],
    groups: [] as SettingsGroup[],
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

  #items: Notice[] = [] as Notice[]
  get items(): Notice[] { return this.#items }
  set items(value: Notice[]) {
    this.#items = value
    this.#controller.setItems(value)
  }

  #groups: SettingsGroup[] = [] as SettingsGroup[]
  get groups(): SettingsGroup[] { return this.#groups }
  set groups(value: SettingsGroup[]) {
    this.#groups = value
    this.#controller.setGroups(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    definePillTabs()
    defineNotificationList()
    defineSettingsList()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "notification-center")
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
    n7.setAttribute('data-slot', "notification-center-grid")
    const n8 = document.createElement('div')
    n8.setAttribute('data-slot', "notification-center-inbox")
    const n9 = document.createElement('us-pill-tabs') as any
    n9.addEventListener('change', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.tab($event.item.id) })
    n8.append(n9)
    const n10 = document.createElement('us-notification-list') as any
    n10.addEventListener('open', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.open($event.id) })
    n10.addEventListener('dismiss', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.dismiss($event.id) })
    n8.append(n10)
    const n11 = document.createComment('if')
    const n11show = toggle(n11, () => {
      const n12 = document.createElement('p')
      n12.setAttribute('data-slot', "block-note")
      const n13 = document.createTextNode("You are all caught up.")
      n12.append(n13)
      return { nodes: [n12], update: () => {
      } }
    }, undefined)
    n8.append(n11)
    n7.append(n8)
    const n14 = document.createElement('us-settings-list') as any
    n7.append(n14)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      if (n9.items !== (state.tabs)) n9.items = state.tabs
      if (n9.value !== (state.tab)) n9.value = state.tab
      if (n10.items !== (state.shown)) n10.items = state.shown
      n11show(Boolean(state.empty))
      if (n14.groups !== (state.groups)) n14.groups = state.groups
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'notification-center', controller: controller, agent: {'actions':{'tab':'Switch between all and unread: pass the tab id.','open':'Open a notification, which marks it read: pass its id.','dismiss':'Remove a notification: pass its id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineNotificationCenter(tag = 'us-notification-center') {
  if (!customElements.get(tag)) customElements.define(tag, NotificationCenterElement)
}
