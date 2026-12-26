// Generated from registry/notification-bell/notification-bell.spec.mjs: edit the spec, then run `pnpm generate`.
// A notification bell that swings and bumps its badge when something new arrives; it opens to the latest, and the count clears once they are seen.
// <us-notification-bell>: set `items` as properties, listen for "open" (the event's detail).
import { createNotificationBell, type Notice } from '@uispace/core/notification-bell'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import '@ui-sdk/web/popover'

export class NotificationBellElement extends HTMLElement {

  #controller = createNotificationBell({
    items: [] as Notice[],
    onOpen: (detail) => this.dispatchEvent(new CustomEvent('open', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #items: Notice[] = [] as Notice[]
  get items(): Notice[] { return this.#items }
  set items(value: Notice[]) {
    this.#items = value
    this.#controller.setItems(value)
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
    n0.setAttribute('data-slot', "notification-bell")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('ui-popover')
    n1.addEventListener('openchange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.setOpen($value) })
    const n2 = document.createElement('ui-popover-trigger')
    const n2w = document.createElement('button')
    n2.append(n2w)
    n2w.setAttribute('data-part', "notification-bell-button")
    const n3 = document.createElement('span')
    n3.setAttribute('data-slot', "notification-bell-icon")
    n3.setAttribute('aria-hidden', "true")
    n2w.append(n3)
    const n4 = document.createComment('if')
    const n4show = toggle(n4, () => {
      const n5 = document.createElement('span')
      n5.setAttribute('data-slot', "notification-bell-badge")
      n5.setAttribute('aria-hidden', "true")
      const n6 = document.createTextNode('')
      n5.append(n6)
      return { nodes: [n5], update: () => {
        attr(n5, 'data-bump', state.bump)
        n6.data = text(state.count)
      } }
    }, undefined)
    n2w.append(n4)
    n1.append(n2)
    const n7 = document.createElement('ui-popover-content')
    n7.setAttribute('data-part', "notification-bell-panel")
    n7.setAttribute('aria-label', "Notifications")
    n7.setAttribute('data-us', "")
    n7.setAttribute('align', "end")
    const n8 = document.createElement('p')
    n8.setAttribute('data-slot', "notification-bell-title")
    const n9 = document.createTextNode("Notifications")
    n8.append(n9)
    n7.append(n8)
    const n10 = document.createElement('ul')
    const n11 = document.createComment('each')
    const n11list = keyed(n11, (n: any) => n.id, (n: any) => {
      const n12 = document.createElement('li')
      const n13 = document.createElement('button')
      n13.setAttribute('type', "button")
      n13.addEventListener('click', () => controller.choose(n.id))
      const n14 = document.createElement('b')
      const n15 = document.createTextNode('')
      n14.append(n15)
      n13.append(n14)
      const n16 = document.createElement('small')
      const n17 = document.createTextNode('')
      n16.append(n17)
      n13.append(n16)
      n12.append(n13)
      const update = (next: any) => {
        n = next
        attr(n12, 'data-unread', n.unread ? '' : undefined)
        n12.style.setProperty('--i', text(n.i))
        n15.data = text(n.title)
        n17.data = text(n.time)
      }
      update(n)
      return { node: n12, update }
    })
    n10.append(n11)
    n7.append(n10)
    n1.append(n7)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-open', state.open ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      attr(n2w, 'aria-label', state.label)
      attr(n2w, 'data-ringing', state.ringing ? '' : undefined)
      n4show(Boolean(state.any))
      n11list(state.items)
      if ('open' in n1) { const n1$open = state.open; queueMicrotask(() => { if ((n1 as any).open !== n1$open) (n1 as any).open = n1$open }) } else attr(n1, 'open', state.open)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'notification-bell', controller: controller, agent: {'actions':{'toggle':'Open the notifications, or close them.','close':'Close the notifications.','choose':'Open a notification: pass its id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineNotificationBell(tag = 'us-notification-bell') {
  if (!customElements.get(tag)) customElements.define(tag, NotificationBellElement)
}
