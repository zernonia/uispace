// Generated from registry/avatar-stack/avatar-stack.spec.mjs: edit the spec, then run `pnpm generate`.
// Overlapping avatars that fan out on hover, with a count for the rest.
// <us-avatar-stack>: set `items`, `max` as properties, listen for  (the event's detail).
import { createAvatarStack, type Avatar } from '@uispace/core/avatar-stack'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class AvatarStackElement extends HTMLElement {

  #controller = createAvatarStack({
    items: [] as Avatar[],
    max: undefined,
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #items: Avatar[] = [] as Avatar[]
  get items(): Avatar[] { return this.#items }
  set items(value: Avatar[]) {
    this.#items = value
    this.#controller.setItems(value)
  }

  #max?: number
  get max(): number | undefined { return this.#max }
  set max(value: number | undefined) {
    this.#max = value
    this.#controller.setMax(value)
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
    n0.setAttribute('data-slot', "avatar-stack")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createComment('each')
    const n1list = keyed(n1, (person: any) => person.id, (person: any) => {
      const n2 = document.createElement('span')
      n2.setAttribute('data-slot', "avatar-stack-item")
      n2.setAttribute('role', "img")
      const n3 = document.createComment('if')
      const n3show = toggle(n3, () => {
        const n4 = document.createElement('img')
        n4.setAttribute('data-slot', "avatar-stack-image")
        n4.setAttribute('alt', "")
        n4.setAttribute('draggable', "false")
        n4.setAttribute('decoding', "async")
        return { nodes: [n4], update: () => {
          attr(n4, 'src', person.src)
        } }
      }, undefined)
      n2.append(n3)
      const n5 = document.createTextNode('')
      n2.append(n5)
      const update = (next: any) => {
        person = next
        attr(n2, 'title', person.name)
        attr(n2, 'aria-label', person.name)
        n2.style.setProperty('--avatar-color', text(person.color))
        n3show(Boolean(person.src))
        n5.data = text(person.initials)
      }
      update(person)
      return { node: n2, update }
    })
    n0.append(n1)
    const n6 = document.createComment('if')
    const n6show = toggle(n6, () => {
      const n7 = document.createElement('span')
      n7.setAttribute('data-slot', "avatar-stack-more")
      const n8 = document.createTextNode('')
      n7.append(n8)
      return { nodes: [n7], update: () => {
        n8.data = text(state.moreLabel)
      } }
    }, undefined)
    n0.append(n6)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n1list(state.shown)
      n6show(Boolean(state.more > 0))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'avatar-stack', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineAvatarStack(tag = 'us-avatar-stack') {
  if (!customElements.get(tag)) customElements.define(tag, AvatarStackElement)
}
