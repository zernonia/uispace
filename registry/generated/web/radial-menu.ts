// Generated from registry/radial-menu/radial-menu.spec.mjs: edit the spec, then run `pnpm generate`.
// A round button that fans its actions out in an arc, one after another.
// <us-radial-menu>: set `items` as properties, listen for "select" (the event's detail).
import { createRadialMenu, type RadialItem } from '@uispace/core/radial-menu'
import { attr, keyed, text } from '@uispace/web/render'

export class RadialMenuElement extends HTMLElement {

  #controller = createRadialMenu({
    items: [] as RadialItem[],
    onSelect: (detail) => this.dispatchEvent(new CustomEvent('select', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #items: RadialItem[] = [] as RadialItem[]
  get items(): RadialItem[] { return this.#items }
  set items(value: RadialItem[]) {
    this.#items = value
    this.#controller.setItems(value)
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
    n0.setAttribute('data-slot', "radial-menu")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createComment('each')
    const n1list = keyed(n1, (item: any) => item.id, (item: any) => {
      const n2 = document.createElement('button')
      n2.setAttribute('type', "button")
      n2.setAttribute('data-slot', "radial-menu-item")
      n2.addEventListener('click', () => controller.select(item.id))
      const n3 = document.createTextNode('')
      n2.append(n3)
      const update = (next: any) => {
        item = next
        attr(n2, 'aria-label', item.label)
        attr(n2, 'title', item.label)
        attr(n2, 'tabindex', state.open ? 0 : -1)
        n2.style.setProperty('--angle', text(item.angle))
        n2.style.setProperty('--i', text(item.i))
        n3.data = text(item.icon)
      }
      update(item)
      return { node: n2, update }
    })
    n0.append(n1)
    const n4 = document.createElement('button')
    n4.setAttribute('type', "button")
    n4.setAttribute('data-slot', "radial-menu-trigger")
    n4.setAttribute('aria-label', "Actions")
    n4.addEventListener('click', () => controller.toggle())
    n0.append(n4)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-open', state.open ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1list(state.items)
      attr(n4, 'aria-expanded', state.open ? 'true' : 'false')
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'radial-menu', controller: controller, agent: {'actions':{'toggle':'Fan the actions out, or fold them back.','select':'Choose an action: pass its id.'}} })
    root.addEventListener('select', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineRadialMenu(tag = 'us-radial-menu') {
  if (!customElements.get(tag)) customElements.define(tag, RadialMenuElement)
}
