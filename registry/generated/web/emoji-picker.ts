// Generated from registry/emoji-picker/emoji-picker.spec.mjs: edit the spec, then run `pnpm generate`.
// An emoji picker: search, category tabs that follow your scroll, arrow-key navigation, a live preview and your recent picks on top.
// <us-emoji-picker>: set `categories`, `recent`, `columns`, `placeholder` as properties, listen for "pick" (the event's detail).
import { createEmojiPicker, type EmojiCategory } from '@uispace/core/emoji-picker'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class EmojiPickerElement extends HTMLElement {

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
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "emoji-picker")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('input')
    n1.setAttribute('type', "search")
    n1.setAttribute('data-slot', "emoji-picker-search")
    n1.setAttribute('autocomplete', "off")
    n0.append(n1)
    const n2 = document.createElement('nav')
    n2.setAttribute('data-slot', "emoji-picker-tabs")
    n2.setAttribute('aria-label', "Categories")
    const n3 = document.createComment('each')
    const n3list = keyed(n3, (t: any) => t.id, (t: any) => {
      const n4 = document.createElement('button')
      n4.setAttribute('type', "button")
      n4.setAttribute('data-slot', "emoji-picker-tab")
      n4.addEventListener('click', () => controller.go(t.id))
      const n5 = document.createTextNode('')
      n4.append(n5)
      const update = (next: any) => {
        t = next
        attr(n4, 'aria-label', t.label)
        attr(n4, 'title', t.label)
        attr(n4, 'aria-current', t.on ? 'true' : undefined)
        n5.data = text(t.icon)
      }
      update(t)
      return { node: n4, update }
    })
    n2.append(n3)
    const n6 = document.createElement('span')
    n6.setAttribute('data-slot', "emoji-picker-marker")
    n6.setAttribute('aria-hidden', "true")
    n2.append(n6)
    n0.append(n2)
    const n7 = document.createElement('div')
    n7.setAttribute('data-slot', "emoji-picker-grid")
    n7.setAttribute('role', "group")
    n7.setAttribute('aria-label', "Emoji")
    const n8 = document.createComment('each')
    const n8list = keyed(n8, (s: any) => s.id, (s: any) => {
      const n9 = document.createElement('section')
      n9.setAttribute('data-slot', "emoji-picker-section")
      const n10 = document.createElement('h4')
      const n11 = document.createTextNode('')
      n10.append(n11)
      n9.append(n10)
      const n12 = document.createElement('div')
      n12.setAttribute('data-slot', "emoji-picker-items")
      const n13 = document.createComment('each')
      const n13list = keyed(n13, (x: any) => x.id, (x: any) => {
        const n14 = document.createElement('button')
        n14.setAttribute('type', "button")
        n14.setAttribute('data-slot', "emoji-picker-emoji")
        n14.addEventListener('pointerenter', () => controller.hover(x.id))
        n14.addEventListener('focus', () => controller.hover(x.id))
        n14.addEventListener('click', () => controller.pick(x.id))
        const n15 = document.createTextNode('')
        n14.append(n15)
        const update = (next: any) => {
          x = next
          attr(n14, 'aria-label', x.n)
          attr(n14, 'tabindex', x.on ? 0 : -1)
          attr(n14, 'data-active', x.on ? '' : undefined)
          attr(n14, 'data-picked', x.picked ? '' : undefined)
          n15.data = text(x.e)
        }
        update(x)
        return { node: n14, update }
      })
      n12.append(n13)
      n9.append(n12)
      const update = (next: any) => {
        s = next
        attr(n9, 'data-section', s.id)
        n11.data = text(s.label)
        n13list(s.items)
      }
      update(s)
      return { node: n9, update }
    })
    n7.append(n8)
    const n16 = document.createComment('if')
    const n16show = toggle(n16, () => {
      const n17 = document.createElement('p')
      n17.setAttribute('data-slot', "emoji-picker-empty")
      const n18 = document.createTextNode("No emoji for “")
      n17.append(n18)
      const n19 = document.createTextNode('')
      n17.append(n19)
      const n20 = document.createTextNode("”.")
      n17.append(n20)
      return { nodes: [n17], update: () => {
        n19.data = text(state.q)
      } }
    }, undefined)
    n7.append(n16)
    n0.append(n7)
    const n21 = document.createElement('footer')
    n21.setAttribute('data-slot', "emoji-picker-preview")
    n21.setAttribute('aria-live', "polite")
    const n22 = document.createElement('span')
    n22.setAttribute('data-slot', "emoji-picker-preview-emoji")
    n22.setAttribute('aria-hidden', "true")
    const n23 = document.createTextNode('')
    n22.append(n23)
    n21.append(n22)
    const n24 = document.createElement('span')
    n24.setAttribute('data-slot', "emoji-picker-preview-name")
    const n25 = document.createTextNode('')
    n24.append(n25)
    n21.append(n24)
    n0.append(n21)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-searching', state.searching ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n0.style.setProperty('--cols', text(state.columns))
      n0.style.setProperty('--tab', text(state.tab))
      n0.style.setProperty('--tabs', text(state.tabs.length))
      attr(n1, 'placeholder', state.placeholder)
      attr(n1, 'aria-label', state.placeholder)
      n3list(state.tabs)
      n8list(state.sections)
      n16show(Boolean(state.none))
      n23.data = text(state.preview)
      n25.data = text(state.previewName)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'emoji-picker', controller: controller, agent: {'actions':{'search':'Filter the emoji: pass the search text.','go':'Scroll to a category: pass its id.','pick':'Choose an emoji: pass its id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineEmojiPicker(tag = 'us-emoji-picker') {
  if (!customElements.get(tag)) customElements.define(tag, EmojiPickerElement)
}
