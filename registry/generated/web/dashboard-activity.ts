// Generated from registry/dashboard-activity/dashboard-activity.spec.mjs: edit the spec, then run `pnpm generate`.
// A live activity feed: while Live is on, new events slide in at the top and the counters tick up; pausing holds it still.
// <us-dashboard-activity>: set `heading`, `items`, `incoming`, `interval` as properties, listen for  (the event's detail).
import { createDashboardActivity, type Activity } from '@uispace/core/blocks/dashboard-activity'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class DashboardActivityElement extends HTMLElement {

  #controller = createDashboardActivity({
    heading: undefined,
    items: [] as Activity[],
    incoming: undefined,
    interval: undefined,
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

  #items: Activity[] = [] as Activity[]
  get items(): Activity[] { return this.#items }
  set items(value: Activity[]) {
    this.#items = value
    this.#controller.setItems(value)
  }

  #incoming?: Omit<Activity, 'id' | 'time'>[]
  get incoming(): Omit<Activity, 'id' | 'time'>[] | undefined { return this.#incoming }
  set incoming(value: Omit<Activity, 'id' | 'time'>[] | undefined) {
    this.#incoming = value
    this.#controller.setIncoming(value)
  }

  #interval?: number
  get interval(): number | undefined { return this.#interval }
  set interval(value: number | undefined) {
    this.#interval = value
    this.#controller.setInterval(value)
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
    n0.setAttribute('data-slot', "dashboard-activity")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "dashboard-activity-card")
    const n2 = document.createElement('header')
    n2.setAttribute('data-slot', "dashboard-activity-head")
    const n3 = document.createElement('h2')
    const n4 = document.createTextNode('')
    n3.append(n4)
    n2.append(n3)
    const n5 = document.createElement('button')
    n5.setAttribute('type', "button")
    n5.setAttribute('data-slot', "dashboard-activity-live")
    n5.addEventListener('click', () => controller.toggle())
    const n6 = document.createElement('i')
    n6.setAttribute('aria-hidden', "true")
    n5.append(n6)
    const n7 = document.createTextNode("Live")
    n5.append(n7)
    n2.append(n5)
    n1.append(n2)
    const n8 = document.createElement('dl')
    n8.setAttribute('data-slot', "dashboard-activity-stats")
    const n9 = document.createComment('each')
    const n9list = keyed(n9, (s: any) => s.id, (s: any) => {
      const n10 = document.createElement('div')
      const n11 = document.createElement('dt')
      const n12 = document.createTextNode('')
      n11.append(n12)
      n10.append(n11)
      const n13 = document.createElement('dd')
      const n14 = document.createTextNode('')
      n13.append(n14)
      n10.append(n13)
      const update = (next: any) => {
        s = next
        attr(n10, 'data-kind', s.id)
        n12.data = text(s.label)
        n14.data = text(s.n)
      }
      update(s)
      return { node: n10, update }
    })
    n8.append(n9)
    n1.append(n8)
    const n15 = document.createElement('ul')
    n15.setAttribute('data-slot', "dashboard-activity-feed")
    n15.setAttribute('aria-live', "polite")
    const n16 = document.createComment('each')
    const n16list = keyed(n16, (a: any) => a.id, (a: any) => {
      const n17 = document.createElement('li')
      n17.setAttribute('data-slot', "dashboard-activity-item")
      const n18 = document.createElement('span')
      n18.setAttribute('data-slot', "dashboard-activity-avatar")
      n18.setAttribute('aria-hidden', "true")
      const n19 = document.createComment('if')
      const n19show = toggle(n19, () => {
        const n20 = document.createElement('img')
        n20.setAttribute('data-slot', "dashboard-activity-image")
        n20.setAttribute('alt', "")
        n20.setAttribute('draggable', "false")
        n20.setAttribute('decoding', "async")
        return { nodes: [n20], update: () => {
          attr(n20, 'src', a.avatar)
        } }
      }, undefined)
      n18.append(n19)
      const n21 = document.createTextNode('')
      n18.append(n21)
      n17.append(n18)
      const n22 = document.createElement('p')
      const n23 = document.createElement('b')
      const n24 = document.createTextNode('')
      n23.append(n24)
      n22.append(n23)
      const n25 = document.createTextNode(" ")
      n22.append(n25)
      const n26 = document.createTextNode('')
      n22.append(n26)
      const n27 = document.createTextNode(" ")
      n22.append(n27)
      const n28 = document.createElement('b')
      const n29 = document.createTextNode('')
      n28.append(n29)
      n22.append(n28)
      n17.append(n22)
      const n30 = document.createElement('small')
      const n31 = document.createTextNode('')
      n30.append(n31)
      n17.append(n30)
      const update = (next: any) => {
        a = next
        attr(n17, 'data-kind', a.kind)
        attr(n17, 'data-fresh', a.fresh ? '' : undefined)
        n17.style.setProperty('--i', text(a.i))
        n19show(Boolean(a.avatar))
        n21.data = text(a.initials)
        n24.data = text(a.who)
        n26.data = text(a.action)
        n29.data = text(a.target)
        n31.data = text(a.time)
      }
      update(a)
      return { node: n17, update }
    })
    n15.append(n16)
    n1.append(n15)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'data-live', state.live ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n4.data = text(state.heading)
      attr(n5, 'aria-pressed', state.live ? 'true' : 'false')
      n9list(state.stats)
      n16list(state.items)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'dashboard-activity', controller: controller, agent: {'actions':{'toggle':'Pause the live feed, or start it again.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineDashboardActivity(tag = 'us-dashboard-activity') {
  if (!customElements.get(tag)) customElements.define(tag, DashboardActivityElement)
}
