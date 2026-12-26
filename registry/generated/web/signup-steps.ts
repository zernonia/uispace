// Generated from registry/signup-steps/signup-steps.spec.mjs: edit the spec, then run `pnpm generate`.
// Sign-up in three steps (account, profile, plan): each checks its fields, the panels slide the way you are going and the bar fills to match.
// <us-signup-steps>: set `title`, `roles`, `plans` as properties, listen for "complete" (the event's detail).
import { createSignupSteps, type SignupPlan } from '@uispace/core/blocks/signup-steps'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class SignupStepsElement extends HTMLElement {

  #controller = createSignupSteps({
    title: undefined as unknown as string,
    roles: [] as string[],
    plans: [] as SignupPlan[],
    onComplete: (detail) => this.dispatchEvent(new CustomEvent('complete', { detail })),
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

  #roles: string[] = [] as string[]
  get roles(): string[] { return this.#roles }
  set roles(value: string[]) {
    this.#roles = value
    this.#controller.setRoles(value)
  }

  #plans: SignupPlan[] = [] as SignupPlan[]
  get plans(): SignupPlan[] { return this.#plans }
  set plans(value: SignupPlan[]) {
    this.#plans = value
    this.#controller.setPlans(value)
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
    n0.setAttribute('data-slot', "signup-steps")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "signup-steps-card")
    const n2 = document.createElement('h2')
    const n3 = document.createTextNode('')
    n2.append(n3)
    n1.append(n2)
    const n4 = document.createElement('ol')
    n4.setAttribute('data-slot', "signup-steps-progress")
    const n5 = document.createComment('each')
    const n5list = keyed(n5, (st: any) => st.id, (st: any) => {
      const n6 = document.createElement('li')
      const n7 = document.createElement('span')
      n7.setAttribute('aria-hidden', "true")
      const n8 = document.createTextNode('')
      n7.append(n8)
      n6.append(n7)
      const n9 = document.createTextNode('')
      n6.append(n9)
      const update = (next: any) => {
        st = next
        attr(n6, 'data-current', st.current ? '' : undefined)
        attr(n6, 'data-done', st.done ? '' : undefined)
        attr(n6, 'aria-current', st.current ? 'step' : undefined)
        n8.data = text(st.n)
        n9.data = text(st.label)
      }
      update(st)
      return { node: n6, update }
    })
    n4.append(n5)
    n1.append(n4)
    const n10 = document.createElement('div')
    n10.setAttribute('data-slot', "signup-steps-bar")
    n10.setAttribute('aria-hidden', "true")
    n1.append(n10)
    const n11 = document.createElement('p')
    n11.setAttribute('data-slot', "sr-only")
    n11.setAttribute('role', "status")
    const n12 = document.createTextNode('')
    n11.append(n12)
    n1.append(n11)
    const n13 = document.createComment('if')
    const n13show = toggle(n13, () => {
      const n14 = document.createElement('form')
      n14.setAttribute('data-slot', "signup-steps-form")
      n14.setAttribute('novalidate', "")
      const n15 = document.createElement('fieldset')
      n15.setAttribute('data-slot', "signup-steps-panel")
      const n16 = document.createElement('legend')
      n16.setAttribute('data-slot', "sr-only")
      const n17 = document.createTextNode("Account")
      n16.append(n17)
      n15.append(n16)
      const n18 = document.createElement('label')
      n18.setAttribute('data-slot', "signup-steps-field")
      const n19 = document.createElement('span')
      const n20 = document.createTextNode("Email")
      n19.append(n20)
      n18.append(n19)
      const n21 = document.createElement('input')
      n21.setAttribute('type', "email")
      n21.setAttribute('name', "email")
      n21.setAttribute('autocomplete', "email")
      n21.setAttribute('placeholder', "you@company.com")
      n18.append(n21)
      n15.append(n18)
      const n22 = document.createElement('label')
      n22.setAttribute('data-slot', "signup-steps-field")
      const n23 = document.createElement('span')
      const n24 = document.createTextNode("Password")
      n23.append(n24)
      n22.append(n23)
      const n25 = document.createElement('input')
      n25.setAttribute('type', "password")
      n25.setAttribute('name', "password")
      n25.setAttribute('autocomplete', "new-password")
      n22.append(n25)
      const n26 = document.createElement('small')
      const n27 = document.createTextNode("At least 8 characters.")
      n26.append(n27)
      n22.append(n26)
      n15.append(n22)
      n14.append(n15)
      const n28 = document.createElement('fieldset')
      n28.setAttribute('data-slot', "signup-steps-panel")
      const n29 = document.createElement('legend')
      n29.setAttribute('data-slot', "sr-only")
      const n30 = document.createTextNode("Profile")
      n29.append(n30)
      n28.append(n29)
      const n31 = document.createElement('label')
      n31.setAttribute('data-slot', "signup-steps-field")
      const n32 = document.createElement('span')
      const n33 = document.createTextNode("Full name")
      n32.append(n33)
      n31.append(n32)
      const n34 = document.createElement('input')
      n34.setAttribute('type', "text")
      n34.setAttribute('name', "name")
      n34.setAttribute('autocomplete', "name")
      n31.append(n34)
      n28.append(n31)
      const n35 = document.createElement('fieldset')
      n35.setAttribute('data-slot', "signup-steps-choices")
      const n36 = document.createElement('legend')
      const n37 = document.createTextNode("What do you do?")
      n36.append(n37)
      n35.append(n36)
      const n38 = document.createComment('each')
      const n38list = keyed(n38, (r: any) => r.id, (r: any) => {
        const n39 = document.createElement('label')
        n39.setAttribute('data-slot', "signup-steps-chip")
        const n40 = document.createElement('input')
        n40.setAttribute('type', "radio")
        n40.setAttribute('name', "role")
        n39.append(n40)
        const n41 = document.createElement('span')
        const n42 = document.createTextNode('')
        n41.append(n42)
        n39.append(n41)
        const update = (next: any) => {
          r = next
          attr(n40, 'value', r.id)
          n42.data = text(r.label)
        }
        update(r)
        return { node: n39, update }
      })
      n35.append(n38)
      n28.append(n35)
      n14.append(n28)
      const n43 = document.createElement('fieldset')
      n43.setAttribute('data-slot', "signup-steps-panel")
      const n44 = document.createElement('legend')
      n44.setAttribute('data-slot', "sr-only")
      const n45 = document.createTextNode("Plan")
      n44.append(n45)
      n43.append(n44)
      const n46 = document.createElement('div')
      n46.setAttribute('data-slot', "signup-steps-plans")
      const n47 = document.createComment('each')
      const n47list = keyed(n47, (p: any) => p.id, (p: any) => {
        const n48 = document.createElement('label')
        n48.setAttribute('data-slot', "signup-steps-plan")
        const n49 = document.createElement('input')
        n49.setAttribute('type', "radio")
        n49.setAttribute('name', "plan")
        n48.append(n49)
        const n50 = document.createElement('span')
        const n51 = document.createElement('strong')
        const n52 = document.createTextNode('')
        n51.append(n52)
        n50.append(n51)
        const n53 = document.createElement('span')
        const n54 = document.createTextNode('')
        n53.append(n54)
        n50.append(n53)
        n48.append(n50)
        const n55 = document.createElement('b')
        const n56 = document.createTextNode('')
        n55.append(n56)
        n48.append(n55)
        const update = (next: any) => {
          p = next
          attr(n49, 'value', p.id)
          n52.data = text(p.name)
          n54.data = text(p.text)
          n56.data = text(p.price)
        }
        update(p)
        return { node: n48, update }
      })
      n46.append(n47)
      n43.append(n46)
      n14.append(n43)
      const n57 = document.createElement('p')
      n57.setAttribute('data-slot', "signup-steps-error")
      n57.setAttribute('aria-live', "polite")
      const n58 = document.createTextNode('')
      n57.append(n58)
      n14.append(n57)
      const n59 = document.createElement('div')
      n59.setAttribute('data-slot', "signup-steps-actions")
      const n60 = document.createComment('if')
      const n60show = toggle(n60, () => {
        const n61 = document.createElement('button')
        n61.setAttribute('type', "button")
        n61.setAttribute('data-slot', "button")
        n61.setAttribute('data-variant', "ghost")
        n61.addEventListener('click', () => controller.back())
        const n62 = document.createTextNode("Back")
        n61.append(n62)
        return { nodes: [n61], update: () => {
        } }
      }, undefined)
      n59.append(n60)
      const n63 = document.createElement('button')
      n63.setAttribute('type', "submit")
      n63.setAttribute('data-slot', "button")
      n63.setAttribute('data-variant', "solid")
      const n64 = document.createTextNode('')
      n63.append(n64)
      n59.append(n63)
      n14.append(n59)
      return { nodes: [n14], update: () => {
        attr(n15, 'data-current', state.step === 0 ? '' : undefined)
        attr(n28, 'data-current', state.step === 1 ? '' : undefined)
        n38list(state.roles)
        attr(n43, 'data-current', state.step === 2 ? '' : undefined)
        n47list(state.plans)
        n58.data = text(state.error)
        n60show(Boolean(state.step > 0))
        n64.data = text(state.last ? 'Create account' : 'Continue')
      } }
    }, () => {
      const n65 = document.createElement('div')
      n65.setAttribute('data-slot', "signup-steps-done")
      n65.setAttribute('role', "status")
      const n66 = document.createElement('span')
      n66.setAttribute('data-slot', "signup-steps-check")
      n66.setAttribute('aria-hidden', "true")
      n65.append(n66)
      const n67 = document.createElement('h3')
      const n68 = document.createTextNode("Welcome, ")
      n67.append(n68)
      const n69 = document.createTextNode('')
      n67.append(n69)
      n65.append(n67)
      const n70 = document.createElement('p')
      const n71 = document.createTextNode("Your account is ready. We sent a link to confirm your email.")
      n70.append(n71)
      n65.append(n70)
      return { nodes: [n65], update: () => {
        n69.data = text(state.name)
      } }
    })
    n1.append(n13)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-direction', state.direction)
      attr(n0, 'class', (this.className || undefined))
      n3.data = text(state.title)
      n5list(state.steps)
      n10.style.setProperty('--fill', text(state.fill))
      n12.data = text(state.stepText)
      n13show(Boolean(!state.done))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'signup-steps', controller: controller, agent: {'actions':{'back':'Go back a step.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineSignupSteps(tag = 'us-signup-steps') {
  if (!customElements.get(tag)) customElements.define(tag, SignupStepsElement)
}
