// Generated from registry/avatar-stack/avatar-stack.spec.mjs: edit the spec, then run `pnpm generate`.
// Overlapping avatars that fan out on hover, with a count for the rest.
// <uv-avatar-stack>: set `items`, `max` as properties, listen for  (the event's detail).
import { createAvatarStack, type Avatar } from '@uiverse/core/avatar-stack'
import { attr, keyed, slotted, toggle } from '@uiverse/web/render'

export class AvatarStackElement extends HTMLElement {

  #given?: Node[]
  #controller = createAvatarStack({
    items: [] as Avatar[],
    max: undefined,
  })
  #unsubscribe?: () => void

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
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "avatar-stack")
    root = n0
    const n1 = document.createComment('each')
    const n1list = keyed(n1, (person: any) => person.id, (person: any) => {
      const n2 = document.createElement('span')
      n2.setAttribute('data-slot', "avatar-stack-item")
      n2.setAttribute('role', "img")
      const n3 = document.createTextNode('')
      n2.append(n3)
      const update = (next: any) => {
        person = next
        attr(n2, 'title', person.name)
        attr(n2, 'aria-label', person.name)
        n2.style.setProperty('--avatar-color', String((person.color) ?? ''))
        n3.data = String((person.initials) ?? '')
      }
      update(person)
      return { node: n2, update }
    })
    n0.append(n1)
    const n4 = document.createComment('if')
    const n4show = toggle(n4, () => {
      const n5 = document.createElement('span')
      n5.setAttribute('data-slot', "avatar-stack-more")
      const n6 = document.createTextNode('')
      n5.append(n6)
      return { nodes: [n5], update: () => {
        n6.data = String((state.moreLabel) ?? '')
      } }
    }, undefined)
    n0.append(n4)
    const update = () => {
      state = controller.getState()
      n1list(state.shown)
      n4show(Boolean(state.more > 0))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#controller.destroy()
  }
}

export function defineAvatarStack(tag = 'uv-avatar-stack') {
  if (!customElements.get(tag)) customElements.define(tag, AvatarStackElement)
}
