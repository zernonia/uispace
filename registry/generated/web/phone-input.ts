// Generated from registry/phone-input/phone-input.spec.mjs: edit the spec, then run `pnpm generate`.
// A phone number field with a searchable country list. Numbers take their country’s spacing as you type, and pasting one with its + code finds the country.
// <us-phone-input>: set `value`, `country`, `preferred`, `label`, `disabled` as properties, listen for "valuechange" (the event's detail).
import { createPhoneInput } from '@uispace/core/phone-input'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import '@ui-sdk/web/popover'

export class PhoneInputElement extends HTMLElement {

  #controller = createPhoneInput({
    value: undefined,
    country: undefined,
    preferred: undefined,
    label: undefined,
    disabled: undefined,
    onValueChange: (detail) => this.dispatchEvent(new CustomEvent('valuechange', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #value?: string
  get value(): string | undefined { return this.#value }
  set value(value: string | undefined) {
    this.#value = value
    this.#controller.setValue(value)
  }

  #country?: string
  get country(): string | undefined { return this.#country }
  set country(value: string | undefined) {
    this.#country = value
    this.#controller.setCountry(value)
  }

  #preferred?: string[]
  get preferred(): string[] | undefined { return this.#preferred }
  set preferred(value: string[] | undefined) {
    this.#preferred = value
    this.#controller.setPreferred(value)
  }

  #label?: string
  get label(): string | undefined { return this.#label }
  set label(value: string | undefined) {
    this.#label = value
    this.#controller.setLabel(value)
  }

  #disabled?: boolean
  get disabled(): boolean | undefined { return this.#disabled }
  set disabled(value: boolean | undefined) {
    this.#disabled = value
    this.#controller.setDisabled(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "phone-input")
    n0.setAttribute('role', "group")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('ui-popover')
    n1.addEventListener('openchange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.setOpen($value) })
    const n2 = document.createElement('ui-popover-trigger')
    const n2w = document.createElement('button')
    n2.append(n2w)
    n2w.setAttribute('data-part', "phone-input-country")
    const n3 = document.createElement('span')
    n3.setAttribute('data-slot', "phone-input-flag")
    n3.setAttribute('aria-hidden', "true")
    const n4 = document.createTextNode('')
    n3.append(n4)
    n2w.append(n3)
    const n5 = document.createElement('span')
    n5.setAttribute('data-slot', "phone-input-dial")
    n5.setAttribute('aria-hidden', "true")
    const n6 = document.createTextNode('')
    n5.append(n6)
    n2w.append(n5)
    const n7 = document.createElement('i')
    n7.setAttribute('data-slot', "phone-input-arrow")
    n7.setAttribute('aria-hidden', "true")
    n2w.append(n7)
    n1.append(n2)
    const n8 = document.createElement('ui-popover-content')
    n8.setAttribute('data-part', "phone-input-picker")
    n8.setAttribute('aria-label', "Country")
    n8.setAttribute('data-us', "")
    n8.setAttribute('side', "bottom")
    n8.setAttribute('align', "start")
    const n9 = document.createElement('input')
    n9.setAttribute('data-slot', "phone-input-search")
    n9.setAttribute('type', "search")
    n9.setAttribute('placeholder', "Search a country or code")
    n9.setAttribute('autocomplete', "off")
    n9.setAttribute('role', "combobox")
    n9.setAttribute('aria-label', "Search a country or code")
    n9.setAttribute('aria-expanded', "true")
    n9.setAttribute('aria-controls', "phone-input-countries")
    n9.setAttribute('aria-autocomplete', "list")
    n8.append(n9)
    const n10 = document.createElement('div')
    n10.setAttribute('data-slot', "phone-input-list")
    n10.setAttribute('id', "phone-input-countries")
    n10.setAttribute('role', "listbox")
    n10.setAttribute('aria-label', "Countries")
    const n11 = document.createComment('each')
    const n11list = keyed(n11, (c: any) => c.id, (c: any) => {
      const n12 = document.createElement('div')
      n12.setAttribute('data-slot', "phone-input-option")
      n12.setAttribute('role', "option")
      n12.addEventListener('click', () => controller.pick(c.id))
      const n13 = document.createElement('span')
      n13.setAttribute('aria-hidden', "true")
      const n14 = document.createTextNode('')
      n13.append(n14)
      n12.append(n13)
      const n15 = document.createElement('b')
      const n16 = document.createTextNode('')
      n15.append(n16)
      n12.append(n15)
      const n17 = document.createElement('small')
      const n18 = document.createTextNode('')
      n17.append(n18)
      n12.append(n17)
      const update = (next: any) => {
        c = next
        attr(n12, 'id', c.dom)
        attr(n12, 'aria-selected', c.on ? 'true' : 'false')
        attr(n12, 'data-active', c.active ? '' : undefined)
        n14.data = text(c.flag)
        n16.data = text(c.name)
        n18.data = text(c.dial)
      }
      update(c)
      return { node: n12, update }
    })
    n10.append(n11)
    n8.append(n10)
    const n19 = document.createComment('if')
    const n19show = toggle(n19, () => {
      const n20 = document.createElement('p')
      n20.setAttribute('data-slot', "phone-input-empty")
      const n21 = document.createTextNode("No country matches.")
      n20.append(n21)
      return { nodes: [n20], update: () => {
      } }
    }, undefined)
    n8.append(n19)
    n1.append(n8)
    n0.append(n1)
    const n22 = document.createElement('input')
    n22.setAttribute('data-slot', "phone-input-field")
    n22.setAttribute('type', "tel")
    n22.setAttribute('autocomplete', "tel-national")
    n0.append(n22)
    const n23 = document.createElement('span')
    n23.setAttribute('data-slot', "phone-input-done")
    n23.setAttribute('aria-hidden', "true")
    n0.append(n23)
    const update = () => {
      state = controller.getState()
      attr(n0, 'aria-label', state.label)
      attr(n0, 'data-valid', state.valid ? '' : undefined)
      attr(n0, 'data-disabled', state.disabled ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      attr(n2w, 'aria-label', state.countryLabel)
      n4.data = text(state.flag)
      n6.data = text(state.dial)
      if ('disabled' in n2) { const n2$disabled = state.disabled; queueMicrotask(() => { if ((n2 as any).disabled !== n2$disabled) (n2 as any).disabled = n2$disabled }) } else attr(n2, 'disabled', state.disabled)
      attr(n9, 'aria-activedescendant', state.activeId)
      n11list(state.options)
      n19show(Boolean(state.none))
      if ('open' in n1) { const n1$open = state.open; queueMicrotask(() => { if ((n1 as any).open !== n1$open) (n1 as any).open = n1$open }) } else attr(n1, 'open', state.open)
      attr(n22, 'placeholder', state.hint)
      attr(n22, 'aria-label', state.label)
      n22.toggleAttribute('disabled', Boolean(state.disabled))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'phone-input', controller: controller, agent: {'actions':{'pick':'Choose the country: pass its two-letter code.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function definePhoneInput(tag = 'us-phone-input') {
  if (!customElements.get(tag)) customElements.define(tag, PhoneInputElement)
}
