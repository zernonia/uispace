// Generated from registry/notification-list/notification-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Notifications with unread dots that shrink away as they are read, one at a time or all at once, and items that fold out when dismissed.
// <us-notification-list>: set `items`, `heading` as properties, listen for "open", "dismiss" (the event's detail).
import { createNotificationList, type Notice } from '@uispace/core/notification-list'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class NotificationListElement extends HTMLElement {

  #controller = createNotificationList({
    items: [] as Notice[],
    heading: undefined,
    onOpen: (detail) => this.dispatchEvent(new CustomEvent('open', { detail })),
    onDismiss: (detail) => this.dispatchEvent(new CustomEvent('dismiss', { detail })),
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

  #heading?: string
  get heading(): string | undefined { return this.#heading }
  set heading(value: string | undefined) {
    this.#heading = value
    this.#controller.setHeading(value)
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
    n0.setAttribute('data-slot', "notification-list")
    n0.setAttribute('aria-label', "Notifications")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('header')
    n1.setAttribute('data-slot', "notification-list-head")
    const n2 = document.createElement('h3')
    const n3 = document.createTextNode('')
    n2.append(n3)
    n1.append(n2)
    const n4 = document.createElement('span')
    n4.setAttribute('data-slot', "notification-list-count")
    const n5 = document.createTextNode('')
    n4.append(n5)
    n1.append(n4)
    const n6 = document.createElement('button')
    n6.setAttribute('type', "button")
    n6.setAttribute('data-slot', "notification-list-read-all")
    n6.addEventListener('click', () => controller.readAll())
    const n7 = document.createTextNode("Mark all read")
    n6.append(n7)
    n1.append(n6)
    n0.append(n1)
    const n8 = document.createElement('ul')
    n8.setAttribute('data-slot', "notification-list-items")
    const n9 = document.createComment('each')
    const n9list = keyed(n9, (n: any) => n.id, (n: any) => {
      const n10 = document.createElement('li')
      n10.setAttribute('data-slot', "notification-list-item")
      const n11 = document.createElement('span')
      n11.setAttribute('data-slot', "notification-list-mark")
      n11.setAttribute('aria-hidden', "true")
      const n12 = document.createTextNode('')
      n11.append(n12)
      n10.append(n11)
      const n13 = document.createElement('button')
      n13.setAttribute('type', "button")
      n13.setAttribute('data-slot', "notification-list-open")
      n13.addEventListener('click', () => controller.open(n.id))
      const n14 = document.createElement('b')
      const n15 = document.createTextNode('')
      n14.append(n15)
      n13.append(n14)
      const n16 = document.createElement('span')
      const n17 = document.createTextNode('')
      n16.append(n17)
      n13.append(n16)
      const n18 = document.createElement('time')
      const n19 = document.createTextNode('')
      n18.append(n19)
      n13.append(n18)
      n10.append(n13)
      const n20 = document.createElement('span')
      n20.setAttribute('data-slot', "notification-list-dot")
      n20.setAttribute('aria-hidden', "true")
      n10.append(n20)
      const n21 = document.createElement('button')
      n21.setAttribute('type', "button")
      n21.setAttribute('data-slot', "notification-list-dismiss")
      n21.setAttribute('aria-label', "Dismiss")
      n21.addEventListener('click', () => controller.dismiss(n.id))
      const n22 = document.createTextNode("×")
      n21.append(n22)
      n10.append(n21)
      const update = (next: any) => {
        n = next
        attr(n10, 'data-unread', n.unread ? '' : undefined)
        attr(n10, 'data-kind', n.kind)
        n10.style.setProperty('--i', text(n.i))
        n12.data = text(n.mark)
        n15.data = text(n.title)
        n17.data = text(n.text)
        n19.data = text(n.time)
      }
      update(n)
      return { node: n10, update }
    })
    n8.append(n9)
    n0.append(n8)
    const n23 = document.createComment('if')
    const n23show = toggle(n23, () => {
      const n24 = document.createElement('p')
      n24.setAttribute('data-slot', "notification-list-empty")
      const n25 = document.createTextNode("Nothing new. Enjoy the quiet.")
      n24.append(n25)
      return { nodes: [n24], update: () => {
      } }
    }, undefined)
    n0.append(n23)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n3.data = text(state.heading)
      attr(n4, 'data-unread', state.unread ? '' : undefined)
      n5.data = text(state.count)
      n6.toggleAttribute('disabled', Boolean(!state.unread))
      n9list(state.items)
      n23show(Boolean(state.empty))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'notification-list', controller: controller, agent: {'actions':{'open':'Open a notification by its id, which marks it read.','readAll':'Mark every notification read.','dismiss':'Dismiss a notification by its id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineNotificationList(tag = 'us-notification-list') {
  if (!customElements.get(tag)) customElements.define(tag, NotificationListElement)
}
