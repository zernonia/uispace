// Generated from registry/theme-toggle/theme-toggle.spec.mjs: edit the spec, then run `pnpm generate`.
// A sun that turns into a moon: rays tuck in and a bite slides across.
// <us-theme-toggle>: set `dark` as properties, listen for "change" (the event's detail).
import { createThemeToggle } from '@uispace/core/theme-toggle'
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'

export class ThemeToggleElement extends HTMLElement {

  #given?: Node[]
  #controller = createThemeToggle({
    dark: undefined,
    onChange: (detail) => this.dispatchEvent(new CustomEvent('change', { detail })),
  })
  #unsubscribe?: () => void

  #dark?: boolean
  get dark(): boolean | undefined { return this.#dark }
  set dark(value: boolean | undefined) {
    this.#dark = value
    this.#controller.setDark(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('button')
    n0.setAttribute('type', "button")
    n0.setAttribute('data-slot', "theme-toggle")
    root = n0
    n0.addEventListener('click', () => controller.toggle())
    const n1 = document.createElement('span')
    n1.setAttribute('data-slot', "theme-toggle-icon")
    n1.setAttribute('aria-hidden', "true")
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'aria-label', state.label)
      attr(n0, 'aria-pressed', state.dark ? 'true' : 'false')
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    Reflect.set(root, Symbol.for('uispace'), { name: 'theme-toggle', controller: controller, agent: {'actions':{'toggle':'Switch between light and dark.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#controller.destroy()
  }
}

export function defineThemeToggle(tag = 'us-theme-toggle') {
  if (!customElements.get(tag)) customElements.define(tag, ThemeToggleElement)
}
