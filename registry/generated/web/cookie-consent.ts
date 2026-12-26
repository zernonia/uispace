// Generated from registry/cookie-consent/cookie-consent.spec.mjs: edit the spec, then run `pnpm generate`.
// A cookie notice: accept, reject, or open the choices and switch each kind on or off; once decided the card drops away.
// <us-cookie-consent>: set `title`, `text`, `kinds` as properties, listen for "decide" (the event's detail).
import { createCookieConsent, type CookieKind } from '@uispace/core/blocks/cookie-consent'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class CookieConsentElement extends HTMLElement {

  #controller = createCookieConsent({
    title: undefined as unknown as string,
    text: undefined as unknown as string,
    kinds: [] as CookieKind[],
    onDecide: (detail) => this.dispatchEvent(new CustomEvent('decide', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #title: string = undefined as unknown as string
  get title(): string { return this.#title }
  set title(value: string) {
    this.#title = value
    this.#controller.setTitle(value)
  }

  #text: string = undefined as unknown as string
  get text(): string { return this.#text }
  set text(value: string) {
    this.#text = value
    this.#controller.setText(value)
  }

  #kinds: CookieKind[] = [] as CookieKind[]
  get kinds(): CookieKind[] { return this.#kinds }
  set kinds(value: CookieKind[]) {
    this.#kinds = value
    this.#controller.setKinds(value)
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
    n0.setAttribute('data-slot', "cookie-consent")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createComment('if')
    const n1show = toggle(n1, () => {
      const n2 = document.createElement('div')
      n2.setAttribute('data-slot', "cookie-consent-card")
      n2.setAttribute('role', "region")
      const n3 = document.createElement('h2')
      const n4 = document.createTextNode('')
      n3.append(n4)
      n2.append(n3)
      const n5 = document.createElement('p')
      const n6 = document.createTextNode('')
      n5.append(n6)
      n2.append(n5)
      const n7 = document.createElement('div')
      n7.setAttribute('data-slot', "cookie-consent-choices")
      const n8 = document.createElement('div')
      const n9 = document.createComment('each')
      const n9list = keyed(n9, (k: any) => k.id, (k: any) => {
        const n10 = document.createElement('div')
        n10.setAttribute('data-slot', "cookie-consent-kind")
        const n11 = document.createElement('span')
        const n12 = document.createElement('strong')
        const n13 = document.createTextNode('')
        n12.append(n13)
        n11.append(n12)
        const n14 = document.createElement('span')
        const n15 = document.createTextNode('')
        n14.append(n15)
        n11.append(n14)
        n10.append(n11)
        const n16 = document.createElement('button')
        n16.setAttribute('type', "button")
        n16.setAttribute('role', "switch")
        n16.setAttribute('data-slot', "cookie-consent-switch")
        n16.addEventListener('click', () => controller.flip(k.id))
        const n17 = document.createElement('span')
        n17.setAttribute('aria-hidden', "true")
        n16.append(n17)
        n10.append(n16)
        const update = (next: any) => {
          k = next
          n13.data = text(k.label)
          n15.data = text(k.text)
          attr(n16, 'aria-checked', k.on ? 'true' : 'false')
          attr(n16, 'aria-disabled', k.required ? 'true' : undefined)
          attr(n16, 'aria-label', k.label)
        }
        update(k)
        return { node: n10, update }
      })
      n8.append(n9)
      n7.append(n8)
      n2.append(n7)
      const n18 = document.createElement('div')
      n18.setAttribute('data-slot', "cookie-consent-actions")
      const n19 = document.createElement('button')
      n19.setAttribute('type', "button")
      n19.setAttribute('data-slot', "button")
      n19.setAttribute('data-variant', "ghost")
      n19.addEventListener('click', () => controller.customize())
      const n20 = document.createTextNode('')
      n19.append(n20)
      n18.append(n19)
      const n21 = document.createElement('button')
      n21.setAttribute('type', "button")
      n21.setAttribute('data-slot', "button")
      n21.setAttribute('data-variant', "outline")
      n21.addEventListener('click', () => controller.rejectAll())
      const n22 = document.createTextNode("Reject all")
      n21.append(n22)
      n18.append(n21)
      const n23 = document.createComment('if')
      const n23show = toggle(n23, () => {
        const n24 = document.createElement('button')
        n24.setAttribute('type', "button")
        n24.setAttribute('data-slot', "button")
        n24.setAttribute('data-variant', "solid")
        n24.addEventListener('click', () => controller.save())
        const n25 = document.createTextNode("Save choices")
        n24.append(n25)
        return { nodes: [n24], update: () => {
        } }
      }, () => {
        const n26 = document.createElement('button')
        n26.setAttribute('type', "button")
        n26.setAttribute('data-slot', "button")
        n26.setAttribute('data-variant', "solid")
        n26.addEventListener('click', () => controller.acceptAll())
        const n27 = document.createTextNode("Accept all")
        n26.append(n27)
        return { nodes: [n26], update: () => {
        } }
      })
      n18.append(n23)
      n2.append(n18)
      return { nodes: [n2], update: () => {
        attr(n2, 'aria-label', state.title)
        attr(n2, 'data-leaving', state.leaving ? '' : undefined)
        attr(n2, 'data-open', state.open ? '' : undefined)
        n4.data = text(state.title)
        n6.data = text(state.text)
        n9list(state.kinds)
        attr(n19, 'aria-expanded', state.open ? 'true' : 'false')
        n20.data = text(state.open ? 'Hide choices' : 'Customize')
        n23show(Boolean(state.open))
      } }
    }, () => {
      const n28 = document.createElement('p')
      n28.setAttribute('data-slot', "cookie-consent-saved")
      n28.setAttribute('role', "status")
      const n29 = document.createTextNode("Your cookie choices are saved. ")
      n28.append(n29)
      const n30 = document.createElement('button')
      n30.setAttribute('type', "button")
      n30.addEventListener('click', () => controller.reopen())
      const n31 = document.createTextNode("Change them")
      n30.append(n31)
      n28.append(n30)
      return { nodes: [n28], update: () => {
      } }
    })
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(!state.decided))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'cookie-consent', controller: controller, agent: {'actions':{'customize':'Open the choices per kind of cookie.','flip':'Switch one kind of cookie on or off: pass its id.','acceptAll':'Accept every cookie.','rejectAll':'Reject every optional cookie.','save':'Save the choices as they are.','reopen':'Show the notice again.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineCookieConsent(tag = 'us-cookie-consent') {
  if (!customElements.get(tag)) customElements.define(tag, CookieConsentElement)
}
