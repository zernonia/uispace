// Generated from registry/onboarding-welcome/onboarding-welcome.spec.mjs: edit the spec, then run `pnpm generate`.
// A three-step welcome: what you do, what you are here for, then a ready screen; steps slide sideways under a progress bar and the end bursts into dots.
// <us-onboarding-welcome>: set `product`, `roles`, `interests` as properties, listen for "finish" (the event's detail).
import { createOnboardingWelcome, type Choice } from '@uispace/core/blocks/onboarding-welcome'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import '@ui-sdk/web/radio'

export class OnboardingWelcomeElement extends HTMLElement {

  #controller = createOnboardingWelcome({
    product: undefined,
    roles: [] as Choice[],
    interests: [] as Choice[],
    onFinish: (detail) => this.dispatchEvent(new CustomEvent('finish', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #product?: string
  get product(): string | undefined { return this.#product }
  set product(value: string | undefined) {
    this.#product = value
    this.#controller.setProduct(value)
  }

  #roles: Choice[] = [] as Choice[]
  get roles(): Choice[] { return this.#roles }
  set roles(value: Choice[]) {
    this.#roles = value
    this.#controller.setRoles(value)
  }

  #interests: Choice[] = [] as Choice[]
  get interests(): Choice[] { return this.#interests }
  set interests(value: Choice[]) {
    this.#interests = value
    this.#controller.setInterests(value)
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
    n0.setAttribute('data-slot', "onboarding-welcome")
    n0.setAttribute('data-block', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "onboarding-welcome-card")
    const n2 = document.createElement('div')
    n2.setAttribute('data-slot', "onboarding-welcome-top")
    const n3 = document.createElement('span')
    n3.setAttribute('data-slot', "onboarding-welcome-progress")
    n3.setAttribute('role', "progressbar")
    n3.setAttribute('aria-valuemin', "1")
    n3.setAttribute('aria-valuemax', "3")
    n3.setAttribute('aria-label', "Progress")
    n2.append(n3)
    const n4 = document.createElement('small')
    const n5 = document.createTextNode('')
    n4.append(n5)
    n2.append(n4)
    n1.append(n2)
    const n6 = document.createElement('div')
    n6.setAttribute('data-slot', "onboarding-welcome-viewport")
    const n7 = document.createElement('div')
    n7.setAttribute('data-slot', "onboarding-welcome-track")
    const n8 = document.createElement('div')
    n8.setAttribute('data-slot', "onboarding-welcome-step")
    const n9 = document.createElement('h2')
    const n10 = document.createTextNode("Welcome to ")
    n9.append(n10)
    const n11 = document.createTextNode('')
    n9.append(n11)
    const n12 = document.createTextNode(". What do you do?")
    n9.append(n12)
    n8.append(n9)
    const n13 = document.createElement('p')
    const n14 = document.createTextNode("We’ll tune examples and templates to fit.")
    n13.append(n14)
    n8.append(n13)
    const n15 = document.createElement('ui-radio-group')
    n15.setAttribute('data-part', "onboarding-welcome-chips")
    n15.setAttribute('data-variant', "chips")
    n15.setAttribute('aria-label', "Role")
    n15.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.role($value) })
    const n16 = document.createComment('each')
    const n16list = keyed(n16, (r: any) => r.id, (r: any) => {
      const n17 = document.createElement('ui-radio')
      const n18 = document.createComment('if')
      const n18show = toggle(n18, () => {
        const n19 = document.createElement('span')
        n19.setAttribute('aria-hidden', "true")
        const n20 = document.createTextNode('')
        n19.append(n20)
        return { nodes: [n19], update: () => {
          n20.data = text(r.emoji)
        } }
      }, undefined)
      n17.append(n18)
      const n21 = document.createTextNode('')
      n17.append(n21)
      const update = (next: any) => {
        r = next
        n17.style.setProperty('--i', text(r.i))
        n18show(Boolean(r.emoji))
        n21.data = text(r.label)
        if ('value' in n17) { const n17$value = r.id; queueMicrotask(() => { if ((n17 as any).value !== n17$value) (n17 as any).value = n17$value }) } else attr(n17, 'value', r.id)
      }
      update(r)
      return { node: n17, update }
    })
    n15.append(n16)
    n8.append(n15)
    n7.append(n8)
    const n22 = document.createElement('div')
    n22.setAttribute('data-slot', "onboarding-welcome-step")
    const n23 = document.createElement('h2')
    const n24 = document.createTextNode("What are you building?")
    n23.append(n24)
    n22.append(n23)
    const n25 = document.createElement('p')
    const n26 = document.createTextNode("Pick as many as you like. ")
    n25.append(n26)
    const n27 = document.createElement('b')
    const n28 = document.createTextNode('')
    n27.append(n28)
    n25.append(n27)
    n22.append(n25)
    const n29 = document.createElement('div')
    n29.setAttribute('data-slot', "onboarding-welcome-chips")
    n29.setAttribute('role', "group")
    n29.setAttribute('aria-label', "Interests")
    const n30 = document.createComment('each')
    const n30list = keyed(n30, (x: any) => x.id, (x: any) => {
      const n31 = document.createElement('button')
      n31.setAttribute('type', "button")
      n31.setAttribute('role', "checkbox")
      n31.addEventListener('click', () => controller.interest(x.id))
      const n32 = document.createComment('if')
      const n32show = toggle(n32, () => {
        const n33 = document.createElement('span')
        n33.setAttribute('aria-hidden', "true")
        const n34 = document.createTextNode('')
        n33.append(n34)
        return { nodes: [n33], update: () => {
          n34.data = text(x.emoji)
        } }
      }, undefined)
      n31.append(n32)
      const n35 = document.createTextNode('')
      n31.append(n35)
      const update = (next: any) => {
        x = next
        attr(n31, 'aria-checked', x.on ? 'true' : 'false')
        n31.style.setProperty('--i', text(x.i))
        n32show(Boolean(x.emoji))
        n35.data = text(x.label)
      }
      update(x)
      return { node: n31, update }
    })
    n29.append(n30)
    n22.append(n29)
    n7.append(n22)
    const n36 = document.createElement('div')
    n36.setAttribute('data-slot', "onboarding-welcome-step")
    n36.setAttribute('data-done', "")
    const n37 = document.createElement('span')
    n37.setAttribute('data-slot', "onboarding-welcome-burst")
    n37.setAttribute('aria-hidden', "true")
    const n38 = document.createComment('each')
    const n38list = keyed(n38, (d: any) => d.id, (d: any) => {
      const n39 = document.createElement('i')
      const update = (next: any) => {
        d = next
        n39.style.setProperty('--i', text(d.i))
        n39.style.setProperty('--hue', text(d.hue))
      }
      update(d)
      return { node: n39, update }
    })
    n37.append(n38)
    n36.append(n37)
    const n40 = document.createElement('h2')
    const n41 = document.createTextNode("You’re all set")
    n40.append(n41)
    n36.append(n40)
    const n42 = document.createElement('p')
    const n43 = document.createTextNode("We picked starters for ")
    n42.append(n43)
    const n44 = document.createTextNode('')
    n42.append(n44)
    const n45 = document.createTextNode(".")
    n42.append(n45)
    n36.append(n42)
    const n46 = document.createElement('button')
    n46.setAttribute('type', "button")
    n46.setAttribute('data-slot', "button")
    n46.setAttribute('data-variant', "ghost")
    n46.setAttribute('data-size', "sm")
    n46.addEventListener('click', () => controller.restart())
    const n47 = document.createTextNode("Start over")
    n46.append(n47)
    n36.append(n46)
    n7.append(n36)
    n6.append(n7)
    n1.append(n6)
    const n48 = document.createComment('if')
    const n48show = toggle(n48, () => {
      const n49 = document.createElement('div')
      n49.setAttribute('data-slot', "onboarding-welcome-nav")
      const n50 = document.createElement('button')
      n50.setAttribute('type', "button")
      n50.setAttribute('data-slot', "button")
      n50.setAttribute('data-variant', "ghost")
      n50.addEventListener('click', () => controller.back())
      const n51 = document.createTextNode("Back")
      n50.append(n51)
      n49.append(n50)
      const n52 = document.createElement('button')
      n52.setAttribute('type', "button")
      n52.setAttribute('data-slot', "button")
      n52.setAttribute('data-variant', "solid")
      n52.addEventListener('click', () => controller.next())
      const n53 = document.createTextNode('')
      n52.append(n53)
      n49.append(n52)
      return { nodes: [n49], update: () => {
        n50.toggleAttribute('disabled', Boolean(state.first))
        n52.toggleAttribute('disabled', Boolean(!state.canNext))
        n53.data = text(state.next)
      } }
    }, undefined)
    n1.append(n48)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      attr(n1, 'data-last', state.last ? '' : undefined)
      attr(n3, 'aria-valuenow', state.step + 1)
      n3.style.setProperty('--pct', text(state.pct))
      n5.data = text(state.count)
      n7.style.setProperty('--shift', text(state.shift))
      attr(n8, 'aria-hidden', state.step !== 0 ? 'true' : undefined)
      n11.data = text(state.product)
      n16list(state.roles)
      if ('value' in n15) { const n15$value = state.rolePick; queueMicrotask(() => { if ((n15 as any).value !== n15$value) (n15 as any).value = n15$value }) } else attr(n15, 'value', state.rolePick)
      attr(n22, 'aria-hidden', state.step !== 1 ? 'true' : undefined)
      n28.data = text(state.picked)
      n30list(state.interests)
      attr(n36, 'aria-hidden', state.step !== 2 ? 'true' : undefined)
      n38list(state.dots)
      n44.data = text(state.summary)
      n48show(Boolean(!state.last))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'onboarding-welcome', controller: controller, agent: {'actions':{'role':'Choose what you do: pass the role id.','interest':'Add or remove an interest: pass its id.','next':'Go to the next step.','back':'Go back a step.','restart':'Start the welcome again.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineOnboardingWelcome(tag = 'us-onboarding-welcome') {
  if (!customElements.get(tag)) customElements.define(tag, OnboardingWelcomeElement)
}
