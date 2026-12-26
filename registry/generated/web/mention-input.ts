// Generated from registry/mention-input/mention-input.spec.mjs: edit the spec, then run `pnpm generate`.
// A message box that knows @people and /commands: a list opens at the caret, and what you pick becomes a chip inside the text.
// <us-mention-input>: set `triggers`, `value`, `placeholder`, `label` as properties, listen for "valuechange" (the event's detail).
import { createMentionInput, type MentionTrigger } from '@uispace/core/mention-input'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class MentionInputElement extends HTMLElement {

  #controller = createMentionInput({
    triggers: [] as MentionTrigger[],
    value: undefined,
    placeholder: undefined,
    label: undefined,
    onValueChange: (detail) => this.dispatchEvent(new CustomEvent('valuechange', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #triggers: MentionTrigger[] = [] as MentionTrigger[]
  get triggers(): MentionTrigger[] { return this.#triggers }
  set triggers(value: MentionTrigger[]) {
    this.#triggers = value
    this.#controller.setTriggers(value)
  }

  #value?: string
  get value(): string | undefined { return this.#value }
  set value(value: string | undefined) {
    this.#value = value
    this.#controller.setValue(value)
  }

  #placeholder?: string
  get placeholder(): string | undefined { return this.#placeholder }
  set placeholder(value: string | undefined) {
    this.#placeholder = value
    this.#controller.setPlaceholder(value)
  }

  #label?: string
  get label(): string | undefined { return this.#label }
  set label(value: string | undefined) {
    this.#label = value
    this.#controller.setLabel(value)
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
    n0.setAttribute('data-slot', "mention-input")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createComment('if')
    const n1show = toggle(n1, () => {
      const n2 = document.createElement('span')
      n2.setAttribute('data-slot', "mention-input-hint")
      n2.setAttribute('aria-hidden', "true")
      const n3 = document.createTextNode('')
      n2.append(n3)
      return { nodes: [n2], update: () => {
        n3.data = text(state.placeholder)
      } }
    }, undefined)
    n0.append(n1)
    const n4 = document.createElement('div')
    n4.setAttribute('data-slot', "mention-input-field")
    n4.setAttribute('role', "textbox")
    n4.setAttribute('tabindex', "0")
    n4.setAttribute('aria-multiline', "true")
    n4.setAttribute('aria-autocomplete', "list")
    n4.setAttribute('aria-haspopup', "listbox")
    n0.append(n4)
    const n5 = document.createComment('if')
    const n5show = toggle(n5, () => {
      const n6 = document.createElement('div')
      n6.setAttribute('data-slot', "mention-input-list")
      n6.setAttribute('popover', "manual")
      n6.setAttribute('id', "mention-input-options")
      n6.setAttribute('role', "listbox")
      const n7 = document.createComment('each')
      const n7list = keyed(n7, (m: any) => m.id, (m: any) => {
        const n8 = document.createElement('div')
        n8.setAttribute('data-slot', "mention-input-option")
        n8.setAttribute('role', "option")
        n8.addEventListener('pointermove', () => controller.hover(m.i))
        n8.addEventListener('click', () => controller.pick(m.id))
        const n9 = document.createComment('if')
        const n9show = toggle(n9, () => {
          const n10 = document.createElement('img')
          n10.setAttribute('alt', "")
          n10.setAttribute('width', "28")
          n10.setAttribute('height', "28")
          n10.setAttribute('decoding', "async")
          return { nodes: [n10], update: () => {
            attr(n10, 'src', m.image)
          } }
        }, undefined)
        n8.append(n9)
        const n11 = document.createComment('if')
        const n11show = toggle(n11, () => {
          const n12 = document.createElement('i')
          n12.setAttribute('aria-hidden', "true")
          const n13 = document.createTextNode('')
          n12.append(n13)
          return { nodes: [n12], update: () => {
            n13.data = text(m.icon)
          } }
        }, undefined)
        n8.append(n11)
        const n14 = document.createElement('span')
        const n15 = document.createElement('b')
        const n16 = document.createTextNode('')
        n15.append(n16)
        n14.append(n15)
        const n17 = document.createComment('if')
        const n17show = toggle(n17, () => {
          const n18 = document.createElement('small')
          const n19 = document.createTextNode('')
          n18.append(n19)
          return { nodes: [n18], update: () => {
            n19.data = text(m.hint)
          } }
        }, undefined)
        n14.append(n17)
        n8.append(n14)
        const update = (next: any) => {
          m = next
          attr(n8, 'id', m.dom)
          attr(n8, 'aria-selected', m.active ? 'true' : 'false')
          attr(n8, 'data-active', m.active ? '' : undefined)
          n9show(Boolean(m.image))
          n11show(Boolean(m.icon))
          n16.data = text(m.label)
          n17show(Boolean(m.hint))
        }
        update(m)
        return { node: n8, update }
      })
      n6.append(n7)
      return { nodes: [n6], update: () => {
        attr(n6, 'aria-label', state.listLabel)
        attr(n6, 'data-up', state.up ? '' : undefined)
        n6.style.setProperty('--x', text(state.x))
        n6.style.setProperty('--y', text(state.y))
        n7list(state.items)
      } }
    }, undefined)
    n0.append(n5)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.empty))
      attr(n4, 'aria-label', state.label)
      attr(n4, 'aria-placeholder', state.placeholder)
      attr(n4, 'aria-controls', state.open ? 'mention-input-options' : undefined)
      attr(n4, 'aria-activedescendant', state.activeId)
      n5show(Boolean(state.open))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'mention-input', controller: controller, agent: {'actions':[]} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineMentionInput(tag = 'us-mention-input') {
  if (!customElements.get(tag)) customElements.define(tag, MentionInputElement)
}
