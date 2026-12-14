// Generated from registry/context-menu/context-menu.spec.mjs: edit the spec, then run `pnpm generate`.
// The context menu as parts: holds the menu, and reports the item picked (`select`). Put a Target and a Content inside.
// <us-context-menu-root>: set `items` as properties, listen for "select" (the event's detail); children fill the content.
import { createContextMenu, type MenuEntry } from '@uispace/core/context-menu'
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'

export class ContextMenuRootElement extends HTMLElement {

  #given?: Node[]
  #controller = createContextMenu({
    items: undefined,
    onSelect: (detail) => this.dispatchEvent(new CustomEvent('select', { detail })),
  })
  #unsubscribe?: () => void

  /** Shared with the parts inside. */
  get controller() { return this.#controller }

  #items?: MenuEntry[]
  get items(): MenuEntry[] | undefined { return this.#items }
  set items(value: MenuEntry[] | undefined) {
    this.#items = value
    this.#controller.setItems(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "context-menu")
    root = n0
    const n1 = document.createElement('span')
    n1.style.display = 'contents'
    const n1given = slotted(given, 'default')
    const n1render = n1given.length ? () => n1given : undefined
    const n1fallback = n1render ? undefined : (() => {

      n1.append()
      return () => {
      }
    })()
    if (n1render) n1.append(...[n1render()].flat())
    n0.append(n1)
    const update = () => {
      state = controller.getState()
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    // Once the parts inside have connected and drawn themselves.
    Reflect.set(root, Symbol.for('uispace'), { name: 'context-menu', controller: controller, agent: {'actions':{'select':'Choose a menu item: pass its id.','close':'Close the menu.'}} })
    queueMicrotask(() => controller.mount(root))
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#controller.destroy()
  }
}

export function defineContextMenuRoot(tag = 'us-context-menu-root') {
  if (!customElements.get(tag)) customElements.define(tag, ContextMenuRootElement)
}
