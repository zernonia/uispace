// Generated from registry/login-card/login-card.spec.mjs: edit the spec, then run `pnpm generate`.
// Sign in with email and password (with a show / hide toggle) or another provider; it shakes when the details are wrong.
// <us-login-card>: set `heading`, `subtitle`, `providers`, `error`, `loading` as properties, listen for "login", "provider", "link" (the event's detail).
import { createLoginCard } from '@uispace/core/blocks/login-card'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class LoginCardElement extends HTMLElement {

  #controller = createLoginCard({
    heading: undefined,
    subtitle: undefined,
    providers: undefined,
    error: undefined,
    loading: undefined,
    onLogin: (detail) => this.dispatchEvent(new CustomEvent('login', { detail })),
    onProvider: (detail) => this.dispatchEvent(new CustomEvent('provider', { detail })),
    onLink: (detail) => this.dispatchEvent(new CustomEvent('link', { detail })),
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

  #subtitle?: string
  get subtitle(): string | undefined { return this.#subtitle }
  set subtitle(value: string | undefined) {
    this.#subtitle = value
    this.#controller.setSubtitle(value)
  }

  #providers?: string[]
  get providers(): string[] | undefined { return this.#providers }
  set providers(value: string[] | undefined) {
    this.#providers = value
    this.#controller.setProviders(value)
  }

  #error?: string
  get error(): string | undefined { return this.#error }
  set error(value: string | undefined) {
    this.#error = value
    this.#controller.setError(value)
  }

  #loading?: boolean
  get loading(): boolean | undefined { return this.#loading }
  set loading(value: boolean | undefined) {
    this.#loading = value
    this.#controller.setLoading(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('form')
    n0.setAttribute('data-slot', "login-card")
    n0.setAttribute('data-block', "")
    n0.setAttribute('novalidate', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('span')
    n1.setAttribute('data-slot', "login-card-logo")
    n1.setAttribute('aria-hidden', "true")
    n0.append(n1)
    const n2 = document.createElement('h2')
    const n3 = document.createTextNode('')
    n2.append(n3)
    n0.append(n2)
    const n4 = document.createElement('p')
    n4.setAttribute('data-slot', "login-card-subtitle")
    const n5 = document.createTextNode('')
    n4.append(n5)
    n0.append(n4)
    const n6 = document.createComment('if')
    const n6show = toggle(n6, () => {
      const n7 = document.createElement('div')
      n7.setAttribute('data-slot', "login-card-providers")
      const n8 = document.createComment('each')
      const n8list = keyed(n8, (p: any) => p.id, (p: any) => {
        const n9 = document.createElement('button')
        n9.setAttribute('type', "button")
        n9.setAttribute('data-slot', "button")
        n9.setAttribute('data-variant', "outline")
        n9.addEventListener('click', () => controller.provider(p.id))
        const n10 = document.createTextNode("Continue with ")
        n9.append(n10)
        const n11 = document.createTextNode('')
        n9.append(n11)
        const update = (next: any) => {
          p = next
          n11.data = text(p.label)
        }
        update(p)
        return { node: n9, update }
      })
      n7.append(n8)
      return { nodes: [n7], update: () => {
        n8list(state.providers)
      } }
    }, undefined)
    n0.append(n6)
    const n12 = document.createComment('if')
    const n12show = toggle(n12, () => {
      const n13 = document.createElement('p')
      n13.setAttribute('data-slot', "login-card-or")
      const n14 = document.createElement('span')
      const n15 = document.createTextNode("or")
      n14.append(n15)
      n13.append(n14)
      return { nodes: [n13], update: () => {
      } }
    }, undefined)
    n0.append(n12)
    const n16 = document.createElement('label')
    n16.setAttribute('data-slot', "contact-form-field")
    const n17 = document.createElement('span')
    const n18 = document.createTextNode("Email")
    n17.append(n18)
    n16.append(n17)
    const n19 = document.createElement('input')
    n19.setAttribute('name', "email")
    n19.setAttribute('type', "email")
    n19.setAttribute('autocomplete', "email")
    n19.setAttribute('data-slot', "input")
    n16.append(n19)
    n0.append(n16)
    const n20 = document.createElement('div')
    n20.setAttribute('data-slot', "contact-form-field")
    const n21 = document.createElement('span')
    n21.setAttribute('data-slot', "login-card-label")
    const n22 = document.createElement('label')
    n22.setAttribute('for', "login-card-password")
    const n23 = document.createTextNode("Password")
    n22.append(n23)
    n21.append(n22)
    const n24 = document.createElement('button')
    n24.setAttribute('type', "button")
    n24.setAttribute('data-slot', "login-card-link")
    n24.addEventListener('click', () => controller.link('forgot'))
    const n25 = document.createTextNode("Forgot?")
    n24.append(n25)
    n21.append(n24)
    n20.append(n21)
    const n26 = document.createElement('span')
    n26.setAttribute('data-slot', "login-card-password")
    const n27 = document.createElement('input')
    n27.setAttribute('id', "login-card-password")
    n27.setAttribute('name', "password")
    n27.setAttribute('autocomplete', "current-password")
    n27.setAttribute('data-slot', "input")
    n26.append(n27)
    const n28 = document.createElement('button')
    n28.setAttribute('type', "button")
    n28.setAttribute('data-slot', "login-card-reveal")
    n28.addEventListener('click', () => controller.toggleReveal())
    n26.append(n28)
    n20.append(n26)
    n0.append(n20)
    const n29 = document.createElement('p')
    n29.setAttribute('data-slot', "login-card-error")
    n29.setAttribute('aria-live', "polite")
    const n30 = document.createTextNode('')
    n29.append(n30)
    n0.append(n29)
    const n31 = document.createElement('button')
    n31.setAttribute('type', "submit")
    n31.setAttribute('data-slot', "button")
    n31.setAttribute('data-variant', "solid")
    const n32 = document.createTextNode('')
    n31.append(n32)
    n0.append(n31)
    const n33 = document.createElement('p')
    n33.setAttribute('data-slot', "login-card-foot")
    const n34 = document.createTextNode("No account? ")
    n33.append(n34)
    const n35 = document.createElement('button')
    n35.setAttribute('type', "button")
    n35.setAttribute('data-slot', "login-card-link")
    n35.addEventListener('click', () => controller.link('signup'))
    const n36 = document.createTextNode("Create one")
    n35.append(n36)
    n33.append(n35)
    n0.append(n33)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n3.data = text(state.heading)
      n5.data = text(state.subtitle)
      n6show(Boolean(state.providers.length > 0))
      n12show(Boolean(state.providers.length > 0))
      attr(n27, 'type', state.reveal ? 'text' : 'password')
      attr(n28, 'aria-label', state.reveal ? 'Hide password' : 'Show password')
      attr(n28, 'aria-pressed', state.reveal ? 'true' : 'false')
      n30.data = text(state.error)
      n31.toggleAttribute('disabled', Boolean(state.loading))
      n32.data = text(state.loading ? 'Signing in…' : 'Sign in')
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'login-card', controller: controller, agent: {'actions':{'toggleReveal':'Show or hide the password.','link':'Follow a link: pass \'forgot\' or \'signup\'.','provider':'Sign in with another provider: pass its id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineLoginCard(tag = 'us-login-card') {
  if (!customElements.get(tag)) customElements.define(tag, LoginCardElement)
}
