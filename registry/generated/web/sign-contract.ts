// Generated from registry/sign-contract/sign-contract.spec.mjs: edit the spec, then run `pnpm generate`.
// Sign a contract: read the terms, sign the pad (Sign waits for a signature) and it is marked signed.
// <us-sign-contract>: set `heading`, `subheading`, `title`, `terms`, `signer` as properties, listen for "sign" (the event's detail).
import { createSignContract } from '@uispace/core/blocks/sign-contract'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import { defineStatus } from './status'
import { defineSteps } from './steps'
import { defineSignaturePad } from './signature-pad'

export class SignContractElement extends HTMLElement {

  #controller = createSignContract({
    heading: undefined,
    subheading: undefined,
    title: undefined as unknown as string,
    terms: undefined,
    signer: undefined,
    onSign: (detail) => this.dispatchEvent(new CustomEvent('sign', { detail })),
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

  #subheading?: string
  get subheading(): string | undefined { return this.#subheading }
  set subheading(value: string | undefined) {
    this.#subheading = value
    this.#controller.setSubheading(value)
  }

  #title: string = undefined as unknown as string
  get title(): string { return this.#title }
  set title(value: string) {
    this.#title = value
    this.#controller.setTitle(value)
  }

  #terms?: string[]
  get terms(): string[] | undefined { return this.#terms }
  set terms(value: string[] | undefined) {
    this.#terms = value
    this.#controller.setTerms(value)
  }

  #signer?: string
  get signer(): string | undefined { return this.#signer }
  set signer(value: string | undefined) {
    this.#signer = value
    this.#controller.setSigner(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineStatus()
    defineSteps()
    defineSignaturePad()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "sign-contract")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createComment('if')
    const n1show = toggle(n1, () => {
      const n2 = document.createElement('header')
      n2.setAttribute('data-slot', "block-head")
      const n3 = document.createElement('h2')
      const n4 = document.createTextNode('')
      n3.append(n4)
      n2.append(n3)
      const n5 = document.createElement('p')
      const n6 = document.createTextNode('')
      n5.append(n6)
      n2.append(n5)
      return { nodes: [n2], update: () => {
        n4.data = text(state.heading)
        n6.data = text(state.subheading)
      } }
    }, undefined)
    n0.append(n1)
    const n7 = document.createElement('article')
    n7.setAttribute('data-slot', "sign-contract-card")
    const n8 = document.createElement('header')
    const n9 = document.createElement('h3')
    const n10 = document.createTextNode('')
    n9.append(n10)
    n8.append(n9)
    const n11 = document.createElement('us-status') as any
    n8.append(n11)
    n7.append(n8)
    const n12 = document.createElement('us-steps') as any
    n7.append(n12)
    const n13 = document.createElement('ol')
    n13.setAttribute('data-slot', "sign-contract-terms")
    const n14 = document.createComment('each')
    const n14list = keyed(n14, (t: any) => t.id, (t: any) => {
      const n15 = document.createElement('li')
      const n16 = document.createTextNode('')
      n15.append(n16)
      const update = (next: any) => {
        t = next
        n16.data = text(t.t)
      }
      update(t)
      return { node: n15, update }
    })
    n13.append(n14)
    n7.append(n13)
    const n17 = document.createElement('div')
    n17.setAttribute('data-slot', "sign-contract-pad")
    const n18 = document.createElement('us-signature-pad') as any
    n18.addEventListener('change', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.drawn($event.empty, $event.dataUrl) })
    n17.append(n18)
    const n19 = document.createElement('small')
    const n20 = document.createTextNode("Sign as ")
    n19.append(n20)
    const n21 = document.createTextNode('')
    n19.append(n21)
    n17.append(n19)
    n7.append(n17)
    const n22 = document.createElement('div')
    n22.setAttribute('data-slot', "block-actions")
    const n23 = document.createElement('button')
    n23.setAttribute('type', "button")
    n23.setAttribute('data-slot', "button")
    n23.setAttribute('data-variant', "solid")
    n23.setAttribute('data-agent-confirm', "Sign the contract with the signature on the pad.")
    n23.addEventListener('click', () => controller.sign())
    const n24 = document.createTextNode('')
    n23.append(n24)
    n22.append(n23)
    n7.append(n22)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      n10.data = text(state.title)
      if (n11.status !== (state.status)) n11.status = state.status
      if (n11.label !== (state.statusLabel)) n11.label = state.statusLabel
      if (n12.items !== (state.steps)) n12.items = state.steps
      if (n12.current !== (state.current)) n12.current = state.current
      n14list(state.terms)
      attr(n17, 'data-signed', state.signed ? '' : undefined)
      n21.data = text(state.signer)
      n23.toggleAttribute('disabled', Boolean(!state.canSign))
      n24.data = text(state.signed ? 'Signed' : 'Sign')
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'sign-contract', controller: controller, agent: {'actions':{'sign':'Sign the contract with the signature on the pad.'},'confirm':{'sign':'Sign the contract with the signature on the pad.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineSignContract(tag = 'us-sign-contract') {
  if (!customElements.get(tag)) customElements.define(tag, SignContractElement)
}
