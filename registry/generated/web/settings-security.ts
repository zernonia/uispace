// Generated from registry/settings-security/settings-security.spec.mjs: edit the spec, then run `pnpm generate`.
// Security settings: a new password (Save waits for a strong one), an authenticator QR code and sign-in preferences.
// <us-settings-security>: set `heading`, `subheading`, `groups`, `issuer`, `account`, `secret` as properties, listen for "save" (the event's detail).
import { createSettingsSecurity, type SettingsGroup } from '@uispace/core/blocks/settings-security'
import { attr, text, toggle } from '@uispace/web/render'
import { definePasswordStrength } from './password-strength'
import { defineQrCode } from './qr-code'
import { defineSettingsList } from './settings-list'

export class SettingsSecurityElement extends HTMLElement {

  #controller = createSettingsSecurity({
    heading: undefined,
    subheading: undefined,
    groups: [] as SettingsGroup[],
    issuer: undefined,
    account: undefined,
    secret: undefined,
    onSave: (detail) => this.dispatchEvent(new CustomEvent('save', { detail })),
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

  #groups: SettingsGroup[] = [] as SettingsGroup[]
  get groups(): SettingsGroup[] { return this.#groups }
  set groups(value: SettingsGroup[]) {
    this.#groups = value
    this.#controller.setGroups(value)
  }

  #issuer?: string
  get issuer(): string | undefined { return this.#issuer }
  set issuer(value: string | undefined) {
    this.#issuer = value
    this.#controller.setIssuer(value)
  }

  #account?: string
  get account(): string | undefined { return this.#account }
  set account(value: string | undefined) {
    this.#account = value
    this.#controller.setAccount(value)
  }

  #secret?: string
  get secret(): string | undefined { return this.#secret }
  set secret(value: string | undefined) {
    this.#secret = value
    this.#controller.setSecret(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    definePasswordStrength()
    defineQrCode()
    defineSettingsList()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "settings-security")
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
    const n7 = document.createElement('div')
    n7.setAttribute('data-slot', "settings-security-grid")
    const n8 = document.createElement('div')
    n8.setAttribute('data-slot', "settings-security-password")
    const n9 = document.createElement('us-password-strength') as any
    n9.label = "New password"
    n9.addEventListener('score', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.score($event.score, $event.strong, $event.value) })
    n8.append(n9)
    const n10 = document.createElement('div')
    n10.setAttribute('data-slot', "block-actions")
    const n11 = document.createElement('small')
    const n12 = document.createTextNode('')
    n11.append(n12)
    n10.append(n11)
    const n13 = document.createElement('button')
    n13.setAttribute('type', "button")
    n13.setAttribute('data-slot', "button")
    n13.setAttribute('data-variant', "solid")
    n13.addEventListener('click', () => controller.save())
    const n14 = document.createTextNode('')
    n13.append(n14)
    n10.append(n13)
    n8.append(n10)
    n7.append(n8)
    const n15 = document.createComment('if')
    const n15show = toggle(n15, () => {
      const n16 = document.createElement('article')
      n16.setAttribute('data-slot', "block-panel")
      n16.setAttribute('data-panel', "twofactor")
      n16.setAttribute('data-agent-secret', "")
      const n17 = document.createElement('header')
      n17.setAttribute('data-slot', "block-panel-head")
      const n18 = document.createElement('h3')
      const n19 = document.createTextNode("Authenticator app")
      n18.append(n19)
      n17.append(n18)
      n16.append(n17)
      const n20 = document.createElement('us-qr-code') as any
      n20.label = "Scan to add the account"
      n16.append(n20)
      const n21 = document.createElement('p')
      n21.setAttribute('data-slot', "block-note")
      const n22 = document.createTextNode('')
      n21.append(n22)
      n16.append(n21)
      return { nodes: [n16], update: () => {
        if (n20.value !== (state.otp)) n20.value = state.otp
        n22.data = text(state.account)
      } }
    }, undefined)
    n7.append(n15)
    const n23 = document.createElement('us-settings-list') as any
    n7.append(n23)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      n12.data = text(state.hint)
      n13.toggleAttribute('disabled', Boolean(!state.strong))
      attr(n13, 'data-saved', state.saved ? '' : undefined)
      n14.data = text(state.saveLabel)
      n15show(Boolean(state.otp))
      if (n23.groups !== (state.groups)) n23.groups = state.groups
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'settings-security', controller: controller, agent: {'actions':{'save':'Save the new password. It must be strong first.'},'secret':['otp']} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineSettingsSecurity(tag = 'us-settings-security') {
  if (!customElements.get(tag)) customElements.define(tag, SettingsSecurityElement)
}
