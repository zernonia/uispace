// Generated from registry/uptime-bars/uptime-bars.spec.mjs: edit the spec, then run `pnpm generate`.
// A status page’s uptime: a bar per day per service that rises in one after another and tells its day and state on hover or focus.
// <us-uptime-bars>: set `services`, `label` as properties, listen for  (the event's detail).
import { createUptimeBars, type Service } from '@uispace/core/uptime-bars'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class UptimeBarsElement extends HTMLElement {

  #controller = createUptimeBars({
    services: [] as Service[],
    label: undefined,
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #services: Service[] = [] as Service[]
  get services(): Service[] { return this.#services }
  set services(value: Service[]) {
    this.#services = value
    this.#controller.setServices(value)
  }

  #label?: string
  get label(): string | undefined { return this.#label }
  set label(value: string | undefined) {
    this.#label = value
    this.#controller.setLabel(value)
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
    n0.setAttribute('data-slot', "uptime-bars")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('header')
    n1.setAttribute('data-slot', "uptime-bars-head")
    const n2 = document.createElement('span')
    n2.setAttribute('aria-hidden', "true")
    n1.append(n2)
    const n3 = document.createElement('b')
    const n4 = document.createTextNode('')
    n3.append(n4)
    n1.append(n3)
    n0.append(n1)
    const n5 = document.createComment('each')
    const n5list = keyed(n5, (s: any) => s.id, (s: any) => {
      const n6 = document.createElement('div')
      n6.setAttribute('data-slot', "uptime-bars-service")
      const n7 = document.createElement('p')
      n7.setAttribute('data-slot', "uptime-bars-name")
      const n8 = document.createElement('b')
      const n9 = document.createTextNode('')
      n8.append(n9)
      n7.append(n8)
      const n10 = document.createElement('span')
      const n11 = document.createTextNode('')
      n10.append(n11)
      n7.append(n10)
      n6.append(n7)
      const n12 = document.createElement('ol')
      n12.setAttribute('data-slot', "uptime-bars-days")
      const n13 = document.createComment('each')
      const n13list = keyed(n13, (d: any) => d.id, (d: any) => {
        const n14 = document.createElement('li')
        n14.setAttribute('data-slot', "uptime-bars-day")
        n14.setAttribute('tabindex', "0")
        n14.addEventListener('pointerenter', () => controller.hover(d.key))
        n14.addEventListener('focus', () => controller.hover(d.key))
        n14.addEventListener('pointerleave', () => controller.leave())
        n14.addEventListener('blur', () => controller.leave())
        const n15 = document.createComment('if')
        const n15show = toggle(n15, () => {
          const n16 = document.createElement('span')
          n16.setAttribute('data-slot', "uptime-bars-tip")
          n16.setAttribute('role', "tooltip")
          const n17 = document.createTextNode('')
          n16.append(n17)
          return { nodes: [n16], update: () => {
            n17.data = text(d.tip)
          } }
        }, undefined)
        n14.append(n15)
        const update = (next: any) => {
          d = next
          attr(n14, 'data-day', d.d)
          attr(n14, 'aria-label', d.tip)
          n14.style.setProperty('--i', text(d.i))
          n15show(Boolean(d.on))
        }
        update(d)
        return { node: n14, update }
      })
      n12.append(n13)
      n6.append(n12)
      const n18 = document.createElement('p')
      n18.setAttribute('data-slot', "uptime-bars-foot")
      const n19 = document.createElement('small')
      const n20 = document.createTextNode('')
      n19.append(n20)
      n18.append(n19)
      const n21 = document.createElement('small')
      const n22 = document.createTextNode('')
      n21.append(n22)
      n18.append(n21)
      const n23 = document.createElement('small')
      const n24 = document.createTextNode("Today")
      n23.append(n24)
      n18.append(n23)
      n6.append(n18)
      const update = (next: any) => {
        s = next
        n9.data = text(s.name)
        attr(n10, 'data-state', s.state)
        n11.data = text(s.stateText)
        attr(n12, 'aria-label', s.name + ', ' + s.uptime)
        n13list(s.days)
        n20.data = text(s.span)
        n22.data = text(s.uptime)
      }
      update(s)
      return { node: n6, update }
    })
    n0.append(n5)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'data-warm', state.warm ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      attr(n1, 'data-ok', state.ok ? '' : undefined)
      n4.data = text(state.all)
      n5list(state.services)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'uptime-bars', controller: controller, agent: {'actions':[]} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineUptimeBars(tag = 'us-uptime-bars') {
  if (!customElements.get(tag)) customElements.define(tag, UptimeBarsElement)
}
