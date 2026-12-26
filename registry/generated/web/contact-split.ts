// Generated from registry/contact-split/contact-split.spec.mjs: edit the spec, then run `pnpm generate`.
// Contact in two halves: ways to reach the team over a map with a bouncing pin, and a form with topic chips that turns into a thank-you once sent.
// <us-contact-split>: set `heading`, `subheading`, `ways`, `topics`, `city` as properties, listen for "send" (the event's detail).
import { createContactSplit, type ContactWay } from '@uispace/core/blocks/contact-split'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import '@ui-sdk/web/radio'

export class ContactSplitElement extends HTMLElement {

  #controller = createContactSplit({
    heading: undefined as unknown as string,
    subheading: undefined,
    ways: [] as ContactWay[],
    topics: undefined,
    city: undefined,
    onSend: (detail) => this.dispatchEvent(new CustomEvent('send', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #heading: string = undefined as unknown as string
  get heading(): string { return this.#heading }
  set heading(value: string) {
    this.#heading = value
    this.#controller.setHeading(value)
  }

  #subheading?: string
  get subheading(): string | undefined { return this.#subheading }
  set subheading(value: string | undefined) {
    this.#subheading = value
    this.#controller.setSubheading(value)
  }

  #ways: ContactWay[] = [] as ContactWay[]
  get ways(): ContactWay[] { return this.#ways }
  set ways(value: ContactWay[]) {
    this.#ways = value
    this.#controller.setWays(value)
  }

  #topics?: string[]
  get topics(): string[] | undefined { return this.#topics }
  set topics(value: string[] | undefined) {
    this.#topics = value
    this.#controller.setTopics(value)
  }

  #city?: string
  get city(): string | undefined { return this.#city }
  set city(value: string | undefined) {
    this.#city = value
    this.#controller.setCity(value)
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
    n0.setAttribute('data-slot', "contact-split")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "contact-split-card")
    const n2 = document.createElement('div')
    n2.setAttribute('data-slot', "contact-split-info")
    const n3 = document.createElement('h2')
    const n4 = document.createTextNode('')
    n3.append(n4)
    n2.append(n3)
    const n5 = document.createElement('p')
    const n6 = document.createTextNode('')
    n5.append(n6)
    n2.append(n5)
    const n7 = document.createElement('dl')
    const n8 = document.createComment('each')
    const n8list = keyed(n8, (w: any) => w.id, (w: any) => {
      const n9 = document.createElement('div')
      const n10 = document.createElement('dt')
      const n11 = document.createTextNode('')
      n10.append(n11)
      n9.append(n10)
      const n12 = document.createElement('dd')
      const n13 = document.createTextNode('')
      n12.append(n13)
      n9.append(n12)
      const update = (next: any) => {
        w = next
        attr(n9, 'data-way', w.id)
        n9.style.setProperty('--i', text(w.i))
        n11.data = text(w.label)
        n13.data = text(w.value)
      }
      update(w)
      return { node: n9, update }
    })
    n7.append(n8)
    n2.append(n7)
    const n14 = document.createElement('div')
    n14.setAttribute('data-slot', "contact-split-map")
    n14.setAttribute('aria-hidden', "true")
    const n15 = document.createElement('i')
    n14.append(n15)
    const n16 = document.createComment('if')
    const n16show = toggle(n16, () => {
      const n17 = document.createElement('span')
      const n18 = document.createTextNode('')
      n17.append(n18)
      return { nodes: [n17], update: () => {
        n18.data = text(state.city)
      } }
    }, undefined)
    n14.append(n16)
    n2.append(n14)
    n1.append(n2)
    const n19 = document.createElement('div')
    n19.setAttribute('data-slot', "contact-split-side")
    const n20 = document.createComment('if')
    const n20show = toggle(n20, () => {
      const n21 = document.createElement('form')
      n21.setAttribute('data-slot', "contact-split-form")
      n21.setAttribute('novalidate', "")
      const n22 = document.createElement('ui-radio-group')
      n22.setAttribute('data-part', "contact-split-topics")
      n22.setAttribute('data-variant', "chips")
      n22.setAttribute('aria-label', "Topic")
      n22.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.topic($value) })
      const n23 = document.createComment('each')
      const n23list = keyed(n23, (t: any) => t.id, (t: any) => {
        const n24 = document.createElement('ui-radio')
        const n25 = document.createTextNode('')
        n24.append(n25)
        const update = (next: any) => {
          t = next
          n25.data = text(t.t)
          if ('value' in n24) { const n24$value = t.id; queueMicrotask(() => { if ((n24 as any).value !== n24$value) (n24 as any).value = n24$value }) } else attr(n24, 'value', t.id)
        }
        update(t)
        return { node: n24, update }
      })
      n22.append(n23)
      n21.append(n22)
      const n26 = document.createElement('label')
      const n27 = document.createElement('span')
      const n28 = document.createTextNode("Name")
      n27.append(n28)
      n26.append(n27)
      const n29 = document.createElement('input')
      n29.setAttribute('name', "name")
      n29.setAttribute('autocomplete', "name")
      n26.append(n29)
      n21.append(n26)
      const n30 = document.createElement('label')
      const n31 = document.createElement('span')
      const n32 = document.createTextNode("Email")
      n31.append(n32)
      n30.append(n31)
      const n33 = document.createElement('input')
      n33.setAttribute('name', "email")
      n33.setAttribute('type', "email")
      n33.setAttribute('autocomplete', "email")
      n30.append(n33)
      n21.append(n30)
      const n34 = document.createElement('label')
      const n35 = document.createElement('span')
      const n36 = document.createTextNode("Message")
      n35.append(n36)
      n34.append(n35)
      const n37 = document.createElement('textarea')
      n37.setAttribute('name', "message")
      n34.append(n37)
      n21.append(n34)
      const n38 = document.createElement('p')
      n38.setAttribute('data-slot', "contact-split-error")
      n38.setAttribute('aria-live', "polite")
      const n39 = document.createTextNode('')
      n38.append(n39)
      n21.append(n38)
      const n40 = document.createElement('button')
      n40.setAttribute('type', "submit")
      n40.setAttribute('data-slot', "button")
      n40.setAttribute('data-variant', "solid")
      const n41 = document.createComment('if')
      const n41show = toggle(n41, () => {
        const n42 = document.createElement('span')
        const n43 = document.createTextNode("Sending…")
        n42.append(n43)
        return { nodes: [n42], update: () => {
        } }
      }, () => {
        const n44 = document.createElement('span')
        const n45 = document.createTextNode("Send message")
        n44.append(n45)
        return { nodes: [n44], update: () => {
        } }
      })
      n40.append(n41)
      n21.append(n40)
      return { nodes: [n21], update: () => {
        n23list(state.topics)
        if ('value' in n22) { const n22$value = state.topicPick; queueMicrotask(() => { if ((n22 as any).value !== n22$value) (n22 as any).value = n22$value }) } else attr(n22, 'value', state.topicPick)
        n39.data = text(state.error)
        n40.toggleAttribute('disabled', Boolean(state.busy))
        n41show(Boolean(state.busy))
      } }
    }, () => {
      const n46 = document.createElement('div')
      n46.setAttribute('data-slot', "contact-split-done")
      n46.setAttribute('role', "status")
      const n47 = document.createElement('span')
      n47.setAttribute('data-slot', "contact-split-plane")
      n47.setAttribute('aria-hidden', "true")
      n46.append(n47)
      const n48 = document.createElement('h3')
      const n49 = document.createTextNode("Thanks, ")
      n48.append(n49)
      const n50 = document.createTextNode('')
      n48.append(n50)
      const n51 = document.createTextNode("!")
      n48.append(n51)
      n46.append(n48)
      const n52 = document.createElement('p')
      const n53 = document.createTextNode("We usually reply within a working day.")
      n52.append(n53)
      n46.append(n52)
      const n54 = document.createElement('button')
      n54.setAttribute('type', "button")
      n54.setAttribute('data-slot', "button")
      n54.setAttribute('data-variant', "outline")
      n54.setAttribute('data-size', "sm")
      n54.addEventListener('click', () => controller.again())
      const n55 = document.createTextNode("Send another")
      n54.append(n55)
      n46.append(n54)
      return { nodes: [n46], update: () => {
        n50.data = text(state.name)
      } }
    })
    n19.append(n20)
    n1.append(n19)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n4.data = text(state.heading)
      n6.data = text(state.subheading)
      n8list(state.ways)
      n16show(Boolean(state.city))
      n20show(Boolean(!state.done))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'contact-split', controller: controller, agent: {'actions':{'topic':'Choose a topic chip: pass its text.','again':'Clear the form to send another message.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineContactSplit(tag = 'us-contact-split') {
  if (!customElements.get(tag)) customElements.define(tag, ContactSplitElement)
}
