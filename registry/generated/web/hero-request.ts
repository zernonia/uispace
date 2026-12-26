// Generated from registry/hero-request/hero-request.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero with a request to try: real code beside the promise, a choice of who it goes to, and each step of the delivery landing one by one until the message arrives on a phone.
// <us-hero-request>: set `heading`, `subheading`, `primary`, `secondary`, `note`, `samples`, `cases`, `sender`, `message`, `button` as properties, listen for "action", "send" (the event's detail).
import { createHeroRequest, type RequestSample, type RequestCase } from '@uispace/core/blocks/hero-request'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import '@ui-sdk/web/segmented-control'
import '@ui-sdk/web/radio'

export class HeroRequestElement extends HTMLElement {

  #controller = createHeroRequest({
    heading: undefined as unknown as string,
    subheading: undefined,
    primary: undefined,
    secondary: undefined,
    note: undefined,
    samples: [] as RequestSample[],
    cases: [] as RequestCase[],
    sender: undefined,
    message: undefined,
    button: undefined,
    onAction: (detail) => this.dispatchEvent(new CustomEvent('action', { detail })),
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

  #primary?: string
  get primary(): string | undefined { return this.#primary }
  set primary(value: string | undefined) {
    this.#primary = value
    this.#controller.setPrimary(value)
  }

  #secondary?: string
  get secondary(): string | undefined { return this.#secondary }
  set secondary(value: string | undefined) {
    this.#secondary = value
    this.#controller.setSecondary(value)
  }

  #note?: string
  get note(): string | undefined { return this.#note }
  set note(value: string | undefined) {
    this.#note = value
    this.#controller.setNote(value)
  }

  #samples: RequestSample[] = [] as RequestSample[]
  get samples(): RequestSample[] { return this.#samples }
  set samples(value: RequestSample[]) {
    this.#samples = value
    this.#controller.setSamples(value)
  }

  #cases: RequestCase[] = [] as RequestCase[]
  get cases(): RequestCase[] { return this.#cases }
  set cases(value: RequestCase[]) {
    this.#cases = value
    this.#controller.setCases(value)
  }

  #sender?: string
  get sender(): string | undefined { return this.#sender }
  set sender(value: string | undefined) {
    this.#sender = value
    this.#controller.setSender(value)
  }

  #message?: string
  get message(): string | undefined { return this.#message }
  set message(value: string | undefined) {
    this.#message = value
    this.#controller.setMessage(value)
  }

  #button?: string
  get button(): string | undefined { return this.#button }
  set button(value: string | undefined) {
    this.#button = value
    this.#controller.setButton(value)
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
    n0.setAttribute('data-slot', "hero-request")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "hero-request-layout")
    const n2 = document.createElement('div')
    n2.setAttribute('data-slot', "hero-request-copy")
    const n3 = document.createElement('h1')
    const n4 = document.createTextNode('')
    n3.append(n4)
    n2.append(n3)
    const n5 = document.createComment('if')
    const n5show = toggle(n5, () => {
      const n6 = document.createElement('p')
      n6.setAttribute('data-slot', "hero-request-subheading")
      const n7 = document.createTextNode('')
      n6.append(n7)
      return { nodes: [n6], update: () => {
        n7.data = text(state.subheading)
      } }
    }, undefined)
    n2.append(n5)
    const n8 = document.createElement('div')
    n8.setAttribute('data-slot', "hero-request-actions")
    const n9 = document.createElement('button')
    n9.setAttribute('type', "button")
    n9.setAttribute('data-slot', "button")
    n9.setAttribute('data-variant', "solid")
    n9.setAttribute('data-size', "lg")
    n9.addEventListener('click', () => controller.act('primary'))
    const n10 = document.createTextNode('')
    n9.append(n10)
    n8.append(n9)
    const n11 = document.createComment('if')
    const n11show = toggle(n11, () => {
      const n12 = document.createElement('button')
      n12.setAttribute('type', "button")
      n12.setAttribute('data-slot', "button")
      n12.setAttribute('data-variant', "ghost")
      n12.setAttribute('data-size', "lg")
      n12.addEventListener('click', () => controller.act('secondary'))
      const n13 = document.createTextNode('')
      n12.append(n13)
      return { nodes: [n12], update: () => {
        n13.data = text(state.secondary)
      } }
    }, undefined)
    n8.append(n11)
    n2.append(n8)
    const n14 = document.createComment('if')
    const n14show = toggle(n14, () => {
      const n15 = document.createElement('p')
      n15.setAttribute('data-slot', "hero-request-note")
      const n16 = document.createTextNode('')
      n15.append(n16)
      return { nodes: [n15], update: () => {
        n16.data = text(state.note)
      } }
    }, undefined)
    n2.append(n14)
    n1.append(n2)
    const n17 = document.createElement('div')
    n17.setAttribute('data-slot', "hero-request-panel")
    const n18 = document.createElement('div')
    n18.setAttribute('data-slot', "hero-request-bar")
    const n19 = document.createElement('ui-segmented-control')
    n19.setAttribute('data-part', "hero-request-languages")
    n19.setAttribute('aria-label', "Language")
    n19.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.language($value) })
    const n20 = document.createElement('ui-segmented-control-indicator')
    n19.append(n20)
    const n21 = document.createComment('each')
    const n21list = keyed(n21, (s: any) => s.id, (s: any) => {
      const n22 = document.createElement('ui-segmented-control-item')
      const n23 = document.createTextNode('')
      n22.append(n23)
      const update = (next: any) => {
        s = next
        n23.data = text(s.label)
        if ('value' in n22) { const n22$value = s.id; queueMicrotask(() => { if ((n22 as any).value !== n22$value) (n22 as any).value = n22$value }) } else attr(n22, 'value', s.id)
      }
      update(s)
      return { node: n22, update }
    })
    n19.append(n21)
    n18.append(n19)
    n17.append(n18)
    const n24 = document.createElement('pre')
    n24.setAttribute('data-slot', "hero-request-code")
    n24.setAttribute('tabindex', "0")
    n24.setAttribute('aria-label', "The request")
    const n25 = document.createElement('code')
    const n26 = document.createComment('each')
    const n26list = keyed(n26, (l: any) => l.id, (l: any) => {
      const n27 = document.createElement('span')
      n27.setAttribute('data-slot', "hero-request-line")
      const n28 = document.createComment('each')
      const n28list = keyed(n28, (t: any) => t.id, (t: any) => {
        const n29 = document.createElement('span')
        const n30 = document.createTextNode('')
        n29.append(n30)
        const update = (next: any) => {
          t = next
          attr(n29, 'data-kind', t.kind)
          n30.data = text(t.text)
        }
        update(t)
        return { node: n29, update }
      })
      n27.append(n28)
      const update = (next: any) => {
        l = next
        n28list(l.tokens)
      }
      update(l)
      return { node: n27, update }
    })
    n25.append(n26)
    n24.append(n25)
    n17.append(n24)
    const n31 = document.createElement('div')
    n31.setAttribute('data-slot', "hero-request-try")
    const n32 = document.createElement('ui-radio-group')
    n32.setAttribute('data-variant', "chips")
    n32.setAttribute('data-part', "hero-request-cases")
    n32.setAttribute('aria-label', "Send it to")
    n32.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.choose($value) })
    const n33 = document.createComment('each')
    const n33list = keyed(n33, (c: any) => c.id, (c: any) => {
      const n34 = document.createElement('ui-radio')
      const n35 = document.createTextNode('')
      n34.append(n35)
      const update = (next: any) => {
        c = next
        n35.data = text(c.label)
        if ('value' in n34) { const n34$value = c.id; queueMicrotask(() => { if ((n34 as any).value !== n34$value) (n34 as any).value = n34$value }) } else attr(n34, 'value', c.id)
      }
      update(c)
      return { node: n34, update }
    })
    n32.append(n33)
    n31.append(n32)
    const n36 = document.createElement('button')
    n36.setAttribute('type', "button")
    n36.setAttribute('data-slot', "button")
    n36.setAttribute('data-variant', "outline")
    n36.setAttribute('data-size', "sm")
    n36.addEventListener('click', () => controller.dispatch())
    const n37 = document.createTextNode('')
    n36.append(n37)
    n31.append(n36)
    n17.append(n31)
    const n38 = document.createElement('div')
    n38.setAttribute('data-slot', "hero-request-result")
    const n39 = document.createElement('ol')
    n39.setAttribute('data-slot', "hero-request-steps")
    const n40 = document.createComment('each')
    const n40list = keyed(n40, (x: any) => x.id, (x: any) => {
      const n41 = document.createElement('li')
      const n42 = document.createElement('i')
      n42.setAttribute('aria-hidden', "true")
      const n43 = document.createComment('if')
      const n43show = toggle(n43, () => {
        const n44 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
        n44.setAttribute('viewBox', "0 0 24 24")
        n44.setAttribute('fill', "none")
        n44.setAttribute('stroke', "currentColor")
        n44.setAttribute('stroke-width', "2.6")
        n44.setAttribute('stroke-linecap', "round")
        n44.setAttribute('stroke-linejoin', "round")
        n44.setAttribute('aria-hidden', "true")
        const n45 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
        n45.setAttribute('d', "M20 6 9 17l-5-5")
        n44.append(n45)
        return { nodes: [n44], update: () => {
        } }
      }, () => {
        const n46 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
        n46.setAttribute('viewBox', "0 0 24 24")
        n46.setAttribute('fill', "none")
        n46.setAttribute('stroke', "currentColor")
        n46.setAttribute('stroke-width', "2.6")
        n46.setAttribute('stroke-linecap', "round")
        n46.setAttribute('stroke-linejoin', "round")
        n46.setAttribute('aria-hidden', "true")
        const n47 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
        n47.setAttribute('d', "M5 12h14")
        n46.append(n47)
        return { nodes: [n46], update: () => {
        } }
      })
      n42.append(n43)
      n41.append(n42)
      const n48 = document.createElement('span')
      const n49 = document.createElement('b')
      const n50 = document.createTextNode('')
      n49.append(n50)
      n48.append(n49)
      const n51 = document.createElement('small')
      const n52 = document.createTextNode('')
      n51.append(n52)
      n48.append(n51)
      n41.append(n48)
      const n53 = document.createComment('if')
      const n53show = toggle(n53, () => {
        const n54 = document.createElement('time')
        const n55 = document.createTextNode('')
        n54.append(n55)
        return { nodes: [n54], update: () => {
          n55.data = text(x.time)
        } }
      }, undefined)
      n41.append(n53)
      const update = (next: any) => {
        x = next
        attr(n41, 'data-state', x.state)
        attr(n41, 'data-shown', x.shown ? '' : undefined)
        n43show(Boolean(x.state === 'ok'))
        n50.data = text(x.label)
        n52.data = text(x.text)
        n53show(Boolean(x.time))
      }
      update(x)
      return { node: n41, update }
    })
    n39.append(n40)
    n38.append(n39)
    const n56 = document.createElement('div')
    n56.setAttribute('data-slot', "hero-request-phone")
    n56.setAttribute('aria-hidden', "true")
    const n57 = document.createElement('div')
    n57.setAttribute('data-slot', "hero-request-message")
    const n58 = document.createElement('p')
    const n59 = document.createElement('b')
    const n60 = document.createTextNode('')
    n59.append(n60)
    n58.append(n59)
    const n61 = document.createElement('small')
    const n62 = document.createTextNode('')
    n61.append(n62)
    n58.append(n61)
    n57.append(n58)
    const n63 = document.createElement('p')
    const n64 = document.createTextNode('')
    n63.append(n64)
    n57.append(n63)
    n56.append(n57)
    n38.append(n56)
    n17.append(n38)
    const n65 = document.createElement('p')
    n65.setAttribute('data-slot', "hero-request-status")
    n65.setAttribute('role', "status")
    const n66 = document.createTextNode('')
    n65.append(n66)
    n17.append(n65)
    n1.append(n17)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n4.data = text(state.heading)
      n5show(Boolean(state.subheading))
      n10.data = text(state.primary)
      n11show(Boolean(state.secondary))
      n14show(Boolean(state.note))
      n21list(state.samples)
      if ('value' in n19) { const n19$value = state.sample; queueMicrotask(() => { if ((n19 as any).value !== n19$value) (n19 as any).value = n19$value }) } else attr(n19, 'value', state.sample)
      n26list(state.lines)
      n33list(state.cases)
      if ('value' in n32) { const n32$value = state.pick; queueMicrotask(() => { if ((n32 as any).value !== n32$value) (n32 as any).value = n32$value }) } else attr(n32, 'value', state.pick)
      n36.toggleAttribute('disabled', Boolean(state.running))
      n37.data = text(state.sendLabel)
      n40list(state.steps)
      attr(n56, 'data-arrived', state.arrived ? '' : undefined)
      n60.data = text(state.sender)
      n62.data = text(state.app)
      n64.data = text(state.message)
      n66.data = text(state.status)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'hero-request', controller: controller, agent: {'actions':{'act':'Follow a button: pass \'primary\' or \'secondary\'.','choose':'Choose who the message goes to and send it: pass the case’s id.','language':'Show the code in another language: pass the sample’s id.','dispatch':'Send the example request again.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineHeroRequest(tag = 'us-hero-request') {
  if (!customElements.get(tag)) customElements.define(tag, HeroRequestElement)
}
