// Generated from registry/settings-notifications/settings-notifications.spec.mjs: edit the spec, then run `pnpm generate`.
// Notification preferences as a grid of events by channel: a channel’s heading toggles its column, and Pause all dims the grid without losing the choices.
// <us-settings-notifications>: set `events`, `channels`, `value` as properties, listen for "change" (the event's detail).
import { createSettingsNotifications, type NotifyEvent } from '@uispace/core/blocks/settings-notifications'
import { attr, keyed, text } from '@uispace/web/render'

export class SettingsNotificationsElement extends HTMLElement {

  #controller = createSettingsNotifications({
    events: [] as NotifyEvent[],
    channels: undefined,
    value: undefined,
    onChange: (detail) => this.dispatchEvent(new CustomEvent('change', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #events: NotifyEvent[] = [] as NotifyEvent[]
  get events(): NotifyEvent[] { return this.#events }
  set events(value: NotifyEvent[]) {
    this.#events = value
    this.#controller.setEvents(value)
  }

  #channels?: string[]
  get channels(): string[] | undefined { return this.#channels }
  set channels(value: string[] | undefined) {
    this.#channels = value
    this.#controller.setChannels(value)
  }

  #value?: Record<string, string[]>
  get value(): Record<string, string[]> | undefined { return this.#value }
  set value(value: Record<string, string[]> | undefined) {
    this.#value = value
    this.#controller.setValue(value)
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
    n0.setAttribute('data-slot', "settings-notifications")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "settings-notifications-card")
    const n2 = document.createElement('header')
    const n3 = document.createElement('div')
    const n4 = document.createElement('h2')
    const n5 = document.createTextNode("Notifications")
    n4.append(n5)
    n3.append(n4)
    const n6 = document.createElement('p')
    const n7 = document.createTextNode("Choose what reaches you, and where.")
    n6.append(n7)
    n3.append(n6)
    n2.append(n3)
    const n8 = document.createElement('label')
    n8.setAttribute('data-slot', "settings-notifications-pause")
    const n9 = document.createTextNode("Pause all")
    n8.append(n9)
    const n10 = document.createElement('button')
    n10.setAttribute('type', "button")
    n10.setAttribute('role', "switch")
    n10.setAttribute('aria-label', "Pause all")
    n10.addEventListener('click', () => controller.pause())
    const n11 = document.createElement('i')
    n10.append(n11)
    n8.append(n10)
    n2.append(n8)
    n1.append(n2)
    const n12 = document.createElement('div')
    n12.setAttribute('data-slot', "settings-notifications-grid")
    n12.setAttribute('role', "table")
    n12.setAttribute('aria-label', "Notification channels")
    const n13 = document.createElement('div')
    n13.setAttribute('data-slot', "settings-notifications-row")
    n13.setAttribute('data-head', "")
    n13.setAttribute('role', "row")
    const n14 = document.createElement('span')
    n14.setAttribute('role', "columnheader")
    const n15 = document.createTextNode("Event")
    n14.append(n15)
    n13.append(n14)
    const n16 = document.createComment('each')
    const n16list = keyed(n16, (c: any) => c.id, (c: any) => {
      const n17 = document.createElement('span')
      n17.setAttribute('role', "columnheader")
      const n18 = document.createElement('button')
      n18.setAttribute('type', "button")
      n18.addEventListener('click', () => controller.column(c.c))
      const n19 = document.createTextNode('')
      n18.append(n19)
      n17.append(n18)
      const update = (next: any) => {
        c = next
        attr(n18, 'aria-label', c.label)
        attr(n18, 'aria-pressed', c.all ? 'true' : 'false')
        n19.data = text(c.c)
      }
      update(c)
      return { node: n17, update }
    })
    n13.append(n16)
    n12.append(n13)
    const n20 = document.createComment('each')
    const n20list = keyed(n20, (r: any) => r.id, (r: any) => {
      const n21 = document.createElement('div')
      n21.setAttribute('data-slot', "settings-notifications-row")
      n21.setAttribute('role', "row")
      const n22 = document.createElement('span')
      n22.setAttribute('role', "rowheader")
      const n23 = document.createElement('b')
      const n24 = document.createTextNode('')
      n23.append(n24)
      n22.append(n23)
      const n25 = document.createElement('small')
      const n26 = document.createTextNode('')
      n25.append(n26)
      n22.append(n25)
      n21.append(n22)
      const n27 = document.createComment('each')
      const n27list = keyed(n27, (x: any) => x.id, (x: any) => {
        const n28 = document.createElement('span')
        n28.setAttribute('role', "cell")
        const n29 = document.createElement('button')
        n29.setAttribute('type', "button")
        n29.setAttribute('role', "checkbox")
        n29.setAttribute('data-slot', "settings-notifications-check")
        n29.addEventListener('click', () => controller.flip(x.e, x.c))
        n28.append(n29)
        const update = (next: any) => {
          x = next
          attr(n29, 'aria-checked', x.on ? 'true' : 'false')
          attr(n29, 'aria-label', x.label)
          n29.toggleAttribute('disabled', Boolean(state.paused))
        }
        update(x)
        return { node: n28, update }
      })
      n21.append(n27)
      const update = (next: any) => {
        r = next
        n21.style.setProperty('--i', text(r.i))
        n24.data = text(r.label)
        n26.data = text(r.text)
        n27list(r.cells)
      }
      update(r)
      return { node: n21, update }
    })
    n12.append(n20)
    n1.append(n12)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'data-paused', state.paused ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      attr(n10, 'aria-checked', state.paused ? 'true' : 'false')
      n16list(state.channels)
      n20list(state.rows)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'settings-notifications', controller: controller, agent: {'actions':{'flip':'Switch one event on a channel on or off: pass the event id and the channel id.','column':'Switch a whole channel on or off: pass the channel id.','pause':'Pause every notification, or resume them. The choices are kept.'}} })
    root.addEventListener('change', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineSettingsNotifications(tag = 'us-settings-notifications') {
  if (!customElements.get(tag)) customElements.define(tag, SettingsNotificationsElement)
}
