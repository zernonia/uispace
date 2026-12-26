// Generated from registry/pill-tabs/pill-tabs.spec.mjs: edit the spec, then run `pnpm generate`.
// Tabs with a raised pill that springs to the chosen one, and a faint pill that follows the pointer.
// <us-pill-tabs>: set `items`, `value` as properties, listen for "change" (the event's detail).
import { createPillTabs, type PillTab } from '@uispace/core/pill-tabs'
import { attr, keyed, text } from '@uispace/web/render'
import '@ui-sdk/web/tabs'

export class PillTabsElement extends HTMLElement {

  #controller = createPillTabs({
    items: [] as PillTab[],
    value: undefined,
    onChange: (detail) => this.dispatchEvent(new CustomEvent('change', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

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
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "pill-tabs")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('span')
    n1.setAttribute('data-slot', "pill-tabs-hover")
    n1.setAttribute('aria-hidden', "true")
    n0.append(n1)
    const n2 = document.createElement('span')
    n2.setAttribute('data-slot', "pill-tabs-pill")
    n2.setAttribute('aria-hidden', "true")
    n0.append(n2)
    const n3 = document.createElement('ui-tabs')
    n3.setAttribute('data-part', "pill-tabs-root")
    n3.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.select($value) })
    const n4 = document.createElement('ui-tabs-list')
    n4.setAttribute('data-part', "pill-tabs-list")
    const n5 = document.createComment('each')
    const n5list = keyed(n5, (item: any) => item.id, (item: any) => {
      const n6 = document.createElement('ui-tabs-tab')
      const n6w = document.createElement('button')
      n6.append(n6w)
      n6w.setAttribute('data-part', "pill-tabs-tab")
      const n7 = document.createTextNode('')
      n6w.append(n7)
      const update = (next: any) => {
        item = next
        attr(n6w, 'data-id', item.id)
        n7.data = text(item.label)
        if ('value' in n6) { const n6$value = item.id; queueMicrotask(() => { if ((n6 as any).value !== n6$value) (n6 as any).value = n6$value }) } else attr(n6, 'value', item.id)
      }
      update(item)
      return { node: n6, update }
    })
    n4.append(n5)
    n3.append(n4)
    n0.append(n3)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n5list(state.items)
      if ('value' in n3) { const n3$value = state.value; queueMicrotask(() => { if ((n3 as any).value !== n3$value) (n3 as any).value = n3$value }) } else attr(n3, 'value', state.value)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'pill-tabs', controller: controller, agent: {'actions':{'select':'Switch to a tab: pass its id.'}} })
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

export function definePillTabs(tag = 'us-pill-tabs') {
  if (!customElements.get(tag)) customElements.define(tag, PillTabsElement)
}
