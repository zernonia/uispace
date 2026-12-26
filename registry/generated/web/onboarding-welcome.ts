// Generated from registry/onboarding-welcome/onboarding-welcome.spec.mjs: edit the spec, then run `pnpm generate`.
// A three-step welcome: what you do, what you are here for, then a ready screen; steps slide sideways under a progress bar and the end bursts into dots.
// <us-onboarding-welcome>: set `product`, `question`, `hint`, `roles`, `interestsQuestion`, `interests` as properties, listen for "finish" (the event's detail).
import { createOnboardingWelcome, type Choice } from '@uispace/core/blocks/onboarding-welcome'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import '@ui-sdk/web/radio'

export class OnboardingWelcomeElement extends HTMLElement {

  #controller = createOnboardingWelcome({
    product: undefined,
    question: undefined,
    hint: undefined,
    roles: [] as Choice[],
    interestsQuestion: undefined,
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

  #question?: string
  get question(): string | undefined { return this.#question }
  set question(value: string | undefined) {
    this.#question = value
    this.#controller.setQuestion(value)
  }

  #hint?: string
  get hint(): string | undefined { return this.#hint }
  set hint(value: string | undefined) {
    this.#hint = value
    this.#controller.setHint(value)
  }

  #roles: Choice[] = [] as Choice[]
  get roles(): Choice[] { return this.#roles }
  set roles(value: Choice[]) {
    this.#roles = value
    this.#controller.setRoles(value)
  }

  #interestsQuestion?: string
  get interestsQuestion(): string | undefined { return this.#interestsQuestion }
  set interestsQuestion(value: string | undefined) {
    this.#interestsQuestion = value
    this.#controller.setInterestsQuestion(value)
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
    n0.setAttribute('data-us', "")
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
    const n10 = document.createComment('if')
    const n10show = toggle(n10, () => {
      const n11 = document.createElement('span')
      const n12 = document.createTextNode("Welcome to ")
      n11.append(n12)
      const n13 = document.createTextNode('')
      n11.append(n13)
      const n14 = document.createTextNode(". ")
      n11.append(n14)
      return { nodes: [n11], update: () => {
        n13.data = text(state.product)
      } }
    }, undefined)
    n9.append(n10)
    const n15 = document.createTextNode('')
    n9.append(n15)
    n8.append(n9)
    const n16 = document.createElement('p')
    const n17 = document.createTextNode('')
    n16.append(n17)
    n8.append(n16)
    const n18 = document.createElement('ui-radio-group')
    n18.setAttribute('data-part', "onboarding-welcome-chips")
    n18.setAttribute('data-variant', "chips")
    n18.setAttribute('aria-label', "Role")
    n18.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.role($value) })
    const n19 = document.createComment('each')
    const n19list = keyed(n19, (r: any) => r.id, (r: any) => {
      const n20 = document.createElement('ui-radio')
      const n21 = document.createComment('if')
      const n21show = toggle(n21, () => {
        const n22 = document.createElement('span')
        n22.setAttribute('aria-hidden', "true")
        const n23 = document.createTextNode('')
        n22.append(n23)
        return { nodes: [n22], update: () => {
          n23.data = text(r.emoji)
        } }
      }, undefined)
      n20.append(n21)
      const n24 = document.createTextNode('')
      n20.append(n24)
      const update = (next: any) => {
        r = next
        n20.style.setProperty('--i', text(r.i))
        n21show(Boolean(r.emoji))
        n24.data = text(r.label)
        if ('value' in n20) { const n20$value = r.id; queueMicrotask(() => { if ((n20 as any).value !== n20$value) (n20 as any).value = n20$value }) } else attr(n20, 'value', r.id)
      }
      update(r)
      return { node: n20, update }
    })
    n18.append(n19)
    n8.append(n18)
    n7.append(n8)
    const n25 = document.createElement('div')
    n25.setAttribute('data-slot', "onboarding-welcome-step")
    const n26 = document.createElement('h2')
    const n27 = document.createTextNode('')
    n26.append(n27)
    n25.append(n26)
    const n28 = document.createElement('p')
    const n29 = document.createTextNode("Pick as many as you like. ")
    n28.append(n29)
    const n30 = document.createElement('b')
    const n31 = document.createTextNode('')
    n30.append(n31)
    n28.append(n30)
    n25.append(n28)
    const n32 = document.createElement('div')
    n32.setAttribute('data-slot', "onboarding-welcome-chips")
    n32.setAttribute('role', "group")
    n32.setAttribute('aria-label', "Interests")
    const n33 = document.createComment('each')
    const n33list = keyed(n33, (x: any) => x.id, (x: any) => {
      const n34 = document.createElement('button')
      n34.setAttribute('type', "button")
      n34.setAttribute('role', "checkbox")
      n34.addEventListener('click', () => controller.interest(x.id))
      const n35 = document.createComment('if')
      const n35show = toggle(n35, () => {
        const n36 = document.createElement('span')
        n36.setAttribute('aria-hidden', "true")
        const n37 = document.createTextNode('')
        n36.append(n37)
        return { nodes: [n36], update: () => {
          n37.data = text(x.emoji)
        } }
      }, undefined)
      n34.append(n35)
      const n38 = document.createTextNode('')
      n34.append(n38)
      const update = (next: any) => {
        x = next
        attr(n34, 'aria-checked', x.on ? 'true' : 'false')
        n34.style.setProperty('--i', text(x.i))
        n35show(Boolean(x.emoji))
        n38.data = text(x.label)
      }
      update(x)
      return { node: n34, update }
    })
    n32.append(n33)
    n25.append(n32)
    n7.append(n25)
    const n39 = document.createElement('div')
    n39.setAttribute('data-slot', "onboarding-welcome-step")
    n39.setAttribute('data-done', "")
    const n40 = document.createElement('span')
    n40.setAttribute('data-slot', "onboarding-welcome-burst")
    n40.setAttribute('aria-hidden', "true")
    const n41 = document.createComment('each')
    const n41list = keyed(n41, (d: any) => d.id, (d: any) => {
      const n42 = document.createElement('i')
      const update = (next: any) => {
        d = next
        n42.style.setProperty('--i', text(d.i))
        n42.style.setProperty('--hue', text(d.hue))
      }
      update(d)
      return { node: n42, update }
    })
    n40.append(n41)
    n39.append(n40)
    const n43 = document.createElement('h2')
    const n44 = document.createTextNode("You’re all set")
    n43.append(n44)
    n39.append(n43)
    const n45 = document.createElement('p')
    const n46 = document.createTextNode("Starting with ")
    n45.append(n46)
    const n47 = document.createTextNode('')
    n45.append(n47)
    const n48 = document.createTextNode(".")
    n45.append(n48)
    n39.append(n45)
    const n49 = document.createElement('button')
    n49.setAttribute('type', "button")
    n49.setAttribute('data-slot', "button")
    n49.setAttribute('data-variant', "ghost")
    n49.setAttribute('data-size', "sm")
    n49.addEventListener('click', () => controller.restart())
    const n50 = document.createTextNode("Start over")
    n49.append(n50)
    n39.append(n49)
    n7.append(n39)
    n6.append(n7)
    n1.append(n6)
    const n51 = document.createComment('if')
    const n51show = toggle(n51, () => {
      const n52 = document.createElement('div')
      n52.setAttribute('data-slot', "onboarding-welcome-nav")
      const n53 = document.createElement('button')
      n53.setAttribute('type', "button")
      n53.setAttribute('data-slot', "button")
      n53.setAttribute('data-variant', "ghost")
      n53.addEventListener('click', () => controller.back())
      const n54 = document.createTextNode("Back")
      n53.append(n54)
      n52.append(n53)
      const n55 = document.createElement('button')
      n55.setAttribute('type', "button")
      n55.setAttribute('data-slot', "button")
      n55.setAttribute('data-variant', "solid")
      n55.addEventListener('click', () => controller.next())
      const n56 = document.createTextNode('')
      n55.append(n56)
      n52.append(n55)
      return { nodes: [n52], update: () => {
        n53.toggleAttribute('disabled', Boolean(state.first))
        n55.toggleAttribute('disabled', Boolean(!state.canNext))
        n56.data = text(state.next)
      } }
    }, undefined)
    n1.append(n51)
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
      n10show(Boolean(state.product))
      n15.data = text(state.question)
      n17.data = text(state.hint)
      n19list(state.roles)
      if ('value' in n18) { const n18$value = state.rolePick; queueMicrotask(() => { if ((n18 as any).value !== n18$value) (n18 as any).value = n18$value }) } else attr(n18, 'value', state.rolePick)
      attr(n25, 'aria-hidden', state.step !== 1 ? 'true' : undefined)
      n27.data = text(state.next2)
      n31.data = text(state.picked)
      n33list(state.interests)
      attr(n39, 'aria-hidden', state.step !== 2 ? 'true' : undefined)
      n41list(state.dots)
      n47.data = text(state.summary)
      n51show(Boolean(!state.last))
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
