// Generated from registry/theme-toggle/theme-toggle.spec.mjs: edit the spec, then run `pnpm generate`.
// A sun that turns into a moon: rays tuck in and a bite slides across.
// <us-theme-toggle>: set `dark` as properties, listen for "change" (the event's detail).
import { createThemeToggle } from '@uispace/core/theme-toggle'
import { attr } from '@uispace/web/render'

export class ThemeToggleElement extends HTMLElement {

  #controller = createThemeToggle({
    dark: undefined,
    onChange: (detail) => this.dispatchEvent(new CustomEvent('change', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #dark?: boolean
  get dark(): boolean | undefined { return this.#dark }
  set dark(value: boolean | undefined) {
    this.#dark = value
    this.#controller.setDark(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('button')
    n0.setAttribute('type', "button")
    n0.setAttribute('data-slot', "theme-toggle")
    n0.setAttribute('data-us', "")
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
      attr(n0, 'class', (this.className || undefined))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'theme-toggle', controller: controller, agent: {'actions':{'toggle':'Switch between light and dark.'}} })
    root.addEventListener('change', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineThemeToggle(tag = 'us-theme-toggle') {
  if (!customElements.get(tag)) customElements.define(tag, ThemeToggleElement)
}
