// Generated from registry/falling-tags/falling-tags.spec.mjs: edit the spec, then run `pnpm generate`.
// Tags that drop in, knock about and settle in a heap. Pick one up and throw it, or press it to choose. For interests, skills and anything too dull as a list.
// <us-falling-tags>: set `items`, `gravity`, `bounce`, `label` as properties, listen for "select" (the event's detail).
import { createFallingTags, type FallingTag } from '@uispace/core/falling-tags'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class FallingTagsElement extends HTMLElement {

  #controller = createFallingTags({
    items: [] as FallingTag[],
    gravity: undefined,
    bounce: undefined,
    label: undefined,
    onSelect: (detail) => this.dispatchEvent(new CustomEvent('select', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #items: FallingTag[] = [] as FallingTag[]
  get items(): FallingTag[] { return this.#items }
  set items(value: FallingTag[]) {
    this.#items = value
    this.#controller.setItems(value)
  }

  #gravity?: number
  get gravity(): number | undefined { return this.#gravity }
  set gravity(value: number | undefined) {
    this.#gravity = value
    this.#controller.setGravity(value)
  }

  #bounce?: number
  get bounce(): number | undefined { return this.#bounce }
  set bounce(value: number | undefined) {
    this.#bounce = value
    this.#controller.setBounce(value)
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
    n0.setAttribute('data-slot', "falling-tags")
    n0.setAttribute('role', "group")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createComment('each')
    const n1list = keyed(n1, (x: any) => x.id, (x: any) => {
      const n2 = document.createElement('button')
      n2.setAttribute('type', "button")
      n2.setAttribute('data-slot', "falling-tags-tag")
      n2.addEventListener('click', () => controller.pick(x.id))
      const n3 = document.createComment('if')
      const n3show = toggle(n3, () => {
        const n4 = document.createElement('img')
        n4.setAttribute('alt', "")
        n4.setAttribute('draggable', "false")
        n4.setAttribute('decoding', "async")
        return { nodes: [n4], update: () => {
          attr(n4, 'src', x.image ?? '')
        } }
      }, undefined)
      n2.append(n3)
      const n5 = document.createComment('if')
      const n5show = toggle(n5, () => {
        const n6 = document.createElement('i')
        n6.setAttribute('aria-hidden', "true")
        const n7 = document.createTextNode('')
        n6.append(n7)
        return { nodes: [n6], update: () => {
          n7.data = text(x.icon ?? '')
        } }
      }, undefined)
      n2.append(n5)
      const n8 = document.createElement('span')
      const n9 = document.createTextNode('')
      n8.append(n9)
      n2.append(n8)
      const update = (next: any) => {
        x = next
        attr(n2, 'data-id', x.id)
        attr(n2, 'data-tinted', x.color ? '' : undefined)
        n2.style.setProperty('--tint', text(x.color ?? ''))
        n3show(Boolean(x.image))
        n5show(Boolean(x.icon))
        n9.data = text(x.label)
      }
      update(x)
      return { node: n2, update }
    })
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'aria-label', state.label)
      attr(n0, 'class', (this.className || undefined))
      n1list(state.items)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'falling-tags', controller: controller, agent: {'actions':{'pick':'Choose a tag: pass its id.','shake':'Throw them all in the air.'}} })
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

export function defineFallingTags(tag = 'us-falling-tags') {
  if (!customElements.get(tag)) customElements.define(tag, FallingTagsElement)
}
