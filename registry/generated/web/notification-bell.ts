// Generated from registry/notification-bell/notification-bell.spec.mjs: edit the spec, then run `pnpm generate`.
// A notification bell that swings and bumps its badge when something new arrives; it opens to the latest, and the count clears once they are seen.
// <us-notification-bell>: set `items` as properties, listen for "open" (the event's detail).
import { createNotificationBell, type Notice } from '@uispace/core/notification-bell'
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'

export class NotificationBellElement extends HTMLElement {

  #given?: Node[]
  #controller = createNotificationBell({
    items: [] as Notice[],
    onOpen: (detail) => this.dispatchEvent(new CustomEvent('open', { detail })),
  })
  #unsubscribe?: () => void

  #items: Notice[] = [] as Notice[]
  get items(): Notice[] { return this.#items }
  set items(value: Notice[]) {
    this.#items = value
    this.#controller.setItems(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "notification-bell")
    root = n0
    const n1 = document.createElement('button')
    n1.setAttribute('type', "button")
    n1.setAttribute('data-slot', "notification-bell-button")
    n1.addEventListener('click', () => controller.toggle())
    const n2 = document.createElement('span')
    n2.setAttribute('data-slot', "notification-bell-icon")
    n2.setAttribute('aria-hidden', "true")
    n1.append(n2)
    const n3 = document.createComment('if')
    const n3show = toggle(n3, () => {
      const n4 = document.createElement('span')
      n4.setAttribute('data-slot', "notification-bell-badge")
      n4.setAttribute('aria-hidden', "true")
      const n5 = document.createTextNode('')
      n4.append(n5)
      return { nodes: [n4], update: () => {
        attr(n4, 'data-bump', state.bump)
        n5.data = text(state.count)
      } }
    }, undefined)
    n1.append(n3)
    n0.append(n1)
    const n6 = document.createComment('if')
    const n6show = toggle(n6, () => {
      const n7 = document.createElement('div')
      n7.setAttribute('data-slot', "notification-bell-panel")
      n7.setAttribute('role', "dialog")
      n7.setAttribute('aria-label', "Notifications")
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
      return { nodes: [n7], update: () => {
        n11list(state.items)
      } }
    }, undefined)
    n0.append(n6)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-open', state.open ? '' : undefined)
      attr(n1, 'aria-label', state.label)
      attr(n1, 'aria-expanded', state.open ? 'true' : 'false')
      attr(n1, 'data-ringing', state.ringing ? '' : undefined)
      n3show(Boolean(state.any))
      n6show(Boolean(state.open))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    Reflect.set(root, Symbol.for('uispace'), { name: 'notification-bell', controller: controller, agent: {'actions':{'toggle':'Open the notifications, or close them.','close':'Close the notifications.','choose':'Open a notification: pass its id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#controller.destroy()
  }
}

export function defineNotificationBell(tag = 'us-notification-bell') {
  if (!customElements.get(tag)) customElements.define(tag, NotificationBellElement)
}
