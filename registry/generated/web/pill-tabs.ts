// Generated from registry/pill-tabs/pill-tabs.spec.mjs: edit the spec, then run `pnpm generate`.
// Tabs with a raised pill that springs to the chosen one, and a faint pill that follows the pointer.
// <us-pill-tabs>: set `items`, `value` as properties, listen for "change" (the event's detail).
import { createPillTabs, type PillTab } from '@uispace/core/pill-tabs'
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'

export class PillTabsElement extends HTMLElement {

  #given?: Node[]
  #controller = createPillTabs({
    items: [] as PillTab[],
    value: undefined,
    onChange: (detail) => this.dispatchEvent(new CustomEvent('change', { detail })),
  })
  #unsubscribe?: () => void

  #items: PillTab[] = [] as PillTab[]
  get items(): PillTab[] { return this.#items }
  set items(value: PillTab[]) {
    this.#items = value
    this.#controller.setItems(value)
  }

  #value?: string
  get value(): string | undefined { return this.#value }
  set value(value: string | undefined) {
    this.#value = value
    this.#controller.setValue(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "pill-tabs")
    n0.setAttribute('role', "tablist")
    root = n0
    const n1 = document.createElement('span')
    n1.setAttribute('data-slot', "pill-tabs-hover")
    n1.setAttribute('aria-hidden', "true")
    n0.append(n1)
    const n2 = document.createElement('span')
    n2.setAttribute('data-slot', "pill-tabs-pill")
    n2.setAttribute('aria-hidden', "true")
    n0.append(n2)
    const n3 = document.createComment('each')
    const n3list = keyed(n3, (item: any) => item.id, (item: any) => {
      const n4 = document.createElement('button')
      n4.setAttribute('type', "button")
      n4.setAttribute('role', "tab")
      n4.setAttribute('data-slot', "pill-tabs-tab")
      n4.addEventListener('click', () => controller.select(item.id))
      const n5 = document.createTextNode('')
      n4.append(n5)
      const update = (next: any) => {
        item = next
        attr(n4, 'data-id', item.id)
        attr(n4, 'aria-selected', state.value === item.id ? 'true' : 'false')
        n5.data = text(item.label)
      }
      update(item)
      return { node: n4, update }
    })
    n0.append(n3)
    const update = () => {
      state = controller.getState()
      n3list(state.items)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    Reflect.set(root, Symbol.for('uispace'), { name: 'pill-tabs', controller: controller, agent: {'actions':{'select':'Switch to a tab: pass its id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#controller.destroy()
  }
}

export function definePillTabs(tag = 'us-pill-tabs') {
  if (!customElements.get(tag)) customElements.define(tag, PillTabsElement)
}
