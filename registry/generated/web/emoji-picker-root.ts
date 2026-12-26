// Generated from registry/emoji-picker/emoji-picker.spec.mjs: edit the spec, then run `pnpm generate`.
// The emoji picker as parts: holds the controller, and the parts inside (search, tabs, grid, empty, preview) go in any order.
// <us-emoji-picker-root>: set `categories`, `recent`, `columns`, `placeholder` as properties, listen for "pick" (the event's detail); children fill the content.
import { createEmojiPicker, type EmojiCategory } from '@uispace/core/emoji-picker'
import { attr, slotted, text } from '@uispace/web/render'

export class EmojiPickerRootElement extends HTMLElement {

  #given?: Node[]
  #controller = createEmojiPicker({
    categories: undefined,
    recent: undefined,
    columns: undefined,
    placeholder: undefined,
    onPick: (detail) => this.dispatchEvent(new CustomEvent('pick', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  /** Shared with the parts inside. */
  get controller() { return this.#controller }

  #categories?: EmojiCategory[]
  get categories(): EmojiCategory[] | undefined { return this.#categories }
  set categories(value: EmojiCategory[] | undefined) {
    this.#categories = value
    this.#controller.setCategories(value)
  }

  #recent?: string[]
  get recent(): string[] | undefined { return this.#recent }
  set recent(value: string[] | undefined) {
    this.#recent = value
    this.#controller.setRecent(value)
  }

  #columns?: number
  get columns(): number | undefined { return this.#columns }
  set columns(value: number | undefined) {
    this.#columns = value
    this.#controller.setColumns(value)
  }

  #placeholder?: string
  get placeholder(): string | undefined { return this.#placeholder }
  set placeholder(value: string | undefined) {
    this.#placeholder = value
    this.#controller.setPlaceholder(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "emoji-picker")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('span')
    n1.style.display = 'contents'
    const n1given = slotted(given, 'default')
    const n1render = n1given.length ? () => n1given : undefined
    if (!n1render) (() => {

      n1.append()
      return () => {
      }
    })()
    if (n1render) n1.append(...[n1render()].flat())
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-searching', state.searching ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n0.style.setProperty('--cols', text(state.columns))
      n0.style.setProperty('--tab', text(state.tab))
      n0.style.setProperty('--tabs', text(state.tabs.length))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    // Once the parts inside have connected and drawn themselves.
    Reflect.set(root, Symbol.for('uispace'), { name: 'emoji-picker', controller: controller, agent: {'actions':{'search':'Filter the emoji: pass the search text.','go':'Scroll to a category: pass its id.','pick':'Choose an emoji: pass its id.'}} })
    queueMicrotask(() => controller.mount(root))
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineEmojiPickerRoot(tag = 'us-emoji-picker-root') {
  if (!customElements.get(tag)) customElements.define(tag, EmojiPickerRootElement)
}
