// Generated from registry/status-page/status-page.spec.mjs: edit the spec, then run `pnpm generate`.
// A public status page: the overall state, each component with uptime bars that rise in, and incidents whose earlier updates unfold as a timeline.
// <us-status-page>: set `brand`, `components`, `incidents` as properties, listen for "subscribe" (the event's detail).
import { createStatusPage, type StatusComponent, type Incident } from '@uispace/core/blocks/status-page'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class StatusPageElement extends HTMLElement {

  #controller = createStatusPage({
    brand: undefined as unknown as string,
    components: [] as StatusComponent[],
    incidents: undefined,
    onSubscribe: (detail) => this.dispatchEvent(new CustomEvent('subscribe', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #brand: string = undefined as unknown as string
  get brand(): string { return this.#brand }
  set brand(value: string) {
    this.#brand = value
    this.#controller.setBrand(value)
  }

  #components: StatusComponent[] = [] as StatusComponent[]
  get components(): StatusComponent[] { return this.#components }
  set components(value: StatusComponent[]) {
    this.#components = value
    this.#controller.setComponents(value)
  }

  #incidents?: Incident[]
  get incidents(): Incident[] | undefined { return this.#incidents }
  set incidents(value: Incident[] | undefined) {
    this.#incidents = value
    this.#controller.setIncidents(value)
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
    n0.setAttribute('data-slot', "status-page")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('header')
    n1.setAttribute('data-slot', "status-page-head")
    const n2 = document.createElement('b')
    const n3 = document.createTextNode('')
    n2.append(n3)
    const n4 = document.createTextNode(" status")
    n2.append(n4)
    n1.append(n2)
    const n5 = document.createElement('button')
    n5.setAttribute('type', "button")
    n5.setAttribute('data-slot', "button")
    n5.setAttribute('data-variant', "outline")
    n5.setAttribute('data-size', "sm")
    n5.addEventListener('click', () => controller.follow())
    const n6 = document.createComment('if')
    const n6show = toggle(n6, () => {
      const n7 = document.createElement('span')
      const n8 = document.createTextNode("✓ Subscribed")
      n7.append(n8)
      return { nodes: [n7], update: () => {
      } }
    }, () => {
      const n9 = document.createElement('span')
      const n10 = document.createTextNode("Subscribe to updates")
      n9.append(n10)
      return { nodes: [n9], update: () => {
      } }
    })
    n5.append(n6)
    n1.append(n5)
    n0.append(n1)
    const n11 = document.createElement('p')
    n11.setAttribute('data-slot', "status-page-banner")
    n11.setAttribute('role', "status")
    const n12 = document.createElement('i')
    n12.setAttribute('aria-hidden', "true")
    n11.append(n12)
    const n13 = document.createTextNode('')
    n11.append(n13)
    n0.append(n11)
    const n14 = document.createElement('ul')
    n14.setAttribute('data-slot', "status-page-components")
    const n15 = document.createComment('each')
    const n15list = keyed(n15, (c: any) => c.id, (c: any) => {
      const n16 = document.createElement('li')
      const n17 = document.createElement('p')
      const n18 = document.createElement('b')
      const n19 = document.createTextNode('')
      n18.append(n19)
      n17.append(n18)
      const n20 = document.createElement('span')
      n20.setAttribute('data-slot', "status-page-state")
      const n21 = document.createTextNode('')
      n20.append(n21)
      n17.append(n20)
      n16.append(n17)
      const n22 = document.createElement('ol')
      n22.setAttribute('data-slot', "status-page-days")
      n22.setAttribute('aria-hidden', "true")
      const n23 = document.createComment('each')
      const n23list = keyed(n23, (d: any) => d.id, (d: any) => {
        const n24 = document.createElement('li')
        const update = (next: any) => {
          d = next
          attr(n24, 'data-day', d.d)
          n24.style.setProperty('--j', text(d.j))
        }
        update(d)
        return { node: n24, update }
      })
      n22.append(n23)
      n16.append(n22)
      const n25 = document.createElement('small')
      const n26 = document.createElement('span')
      const n27 = document.createTextNode("90 days ago")
      n26.append(n27)
      n25.append(n26)
      const n28 = document.createTextNode('')
      n25.append(n28)
      const n29 = document.createElement('span')
      const n30 = document.createTextNode("Today")
      n29.append(n30)
      n25.append(n29)
      n16.append(n25)
      const update = (next: any) => {
        c = next
        n16.style.setProperty('--i', text(c.i))
        n19.data = text(c.name)
        attr(n20, 'data-state', c.state)
        n21.data = text(c.word)
        n23list(c.days)
        n28.data = text(c.uptime)
      }
      update(c)
      return { node: n16, update }
    })
    n14.append(n15)
    n0.append(n14)
    const n31 = document.createElement('div')
    n31.setAttribute('data-slot', "status-page-incidents")
    const n32 = document.createElement('h3')
    const n33 = document.createTextNode("Past incidents")
    n32.append(n33)
    n31.append(n32)
    const n34 = document.createComment('if')
    const n34show = toggle(n34, () => {
      const n35 = document.createElement('p')
      n35.setAttribute('data-slot', "status-page-quiet")
      const n36 = document.createTextNode("No incidents in the last 90 days.")
      n35.append(n36)
      return { nodes: [n35], update: () => {
      } }
    }, undefined)
    n31.append(n34)
    const n37 = document.createComment('each')
    const n37list = keyed(n37, (x: any) => x.id, (x: any) => {
      const n38 = document.createElement('article')
      n38.setAttribute('data-slot', "status-page-incident")
      const n39 = document.createElement('p')
      n39.setAttribute('data-slot', "status-page-when")
      const n40 = document.createTextNode('')
      n39.append(n40)
      n38.append(n39)
      const n41 = document.createElement('h4')
      const n42 = document.createTextNode('')
      n41.append(n42)
      n38.append(n41)
      const n43 = document.createElement('p')
      const n44 = document.createElement('span')
      n44.setAttribute('data-slot', "status-page-step")
      const n45 = document.createTextNode('')
      n44.append(n45)
      n43.append(n44)
      const n46 = document.createTextNode(" ")
      n43.append(n46)
      const n47 = document.createTextNode('')
      n43.append(n47)
      n38.append(n43)
      const n48 = document.createComment('if')
      const n48show = toggle(n48, () => {
        const n49 = document.createElement('button')
        n49.setAttribute('type', "button")
        n49.setAttribute('data-slot', "status-page-more")
        n49.addEventListener('click', () => controller.toggle(x.id))
        const n50 = document.createTextNode('')
        n49.append(n50)
        return { nodes: [n49], update: () => {
          attr(n49, 'aria-expanded', x.open ? 'true' : 'false')
          n50.data = text(x.more)
        } }
      }, undefined)
      n38.append(n48)
      const n51 = document.createComment('if')
      const n51show = toggle(n51, () => {
        const n52 = document.createElement('ol')
        n52.setAttribute('data-slot', "status-page-updates")
        const n53 = document.createComment('each')
        const n53list = keyed(n53, (u: any) => u.id, (u: any) => {
          const n54 = document.createElement('li')
          const n55 = document.createElement('span')
          n55.setAttribute('data-slot', "status-page-step")
          const n56 = document.createTextNode('')
          n55.append(n56)
          n54.append(n55)
          const n57 = document.createElement('small')
          const n58 = document.createTextNode('')
          n57.append(n58)
          n54.append(n57)
          const n59 = document.createElement('p')
          const n60 = document.createTextNode('')
          n59.append(n60)
          n54.append(n59)
          const update = (next: any) => {
            u = next
            n54.style.setProperty('--j', text(u.j))
            attr(n55, 'data-step', u.state)
            n56.data = text(u.word)
            n58.data = text(u.time)
            n60.data = text(u.text)
          }
          update(u)
          return { node: n54, update }
        })
        n52.append(n53)
        return { nodes: [n52], update: () => {
          n53list(x.earlier)
        } }
      }, undefined)
      n38.append(n51)
      const update = (next: any) => {
        x = next
        n38.style.setProperty('--i', text(x.i))
        n40.data = text(x.date)
        n42.data = text(x.title)
        attr(n44, 'data-step', x.latestState)
        n45.data = text(x.latest)
        n47.data = text(x.summary)
        n48show(Boolean(x.more))
        n51show(Boolean(x.open))
      }
      update(x)
      return { node: n38, update }
    })
    n31.append(n37)
    n0.append(n31)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n3.data = text(state.brand)
      n5.toggleAttribute('disabled', Boolean(state.subscribed))
      n6show(Boolean(state.subscribed))
      attr(n11, 'data-state', state.state)
      n13.data = text(state.headline)
      n15list(state.components)
      n34show(Boolean(state.quiet))
      n37list(state.incidents)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'status-page', controller: controller, agent: {'actions':{'toggle':'Unfold or fold an incident’s earlier updates: pass its id.','follow':'Subscribe to status updates.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineStatusPage(tag = 'us-status-page') {
  if (!customElements.get(tag)) customElements.define(tag, StatusPageElement)
}
