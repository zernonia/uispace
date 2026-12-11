// Generated from registry/animated-tooltip/animated-tooltip.spec.mjs: edit the spec, then run `pnpm generate`.
// A row of avatars; hovering one springs up a name card that swings with the pointer like it hangs from a thread.
// <uv-animated-tooltip>: set `items` as properties, listen for  (the event's detail).
import { createAnimatedTooltip, type TooltipPerson } from '@uiverse/core/animated-tooltip'
import { attr, keyed, slotted, text, toggle } from '@uiverse/web/render'

export class AnimatedTooltipElement extends HTMLElement {

  #given?: Node[]
  #controller = createAnimatedTooltip({
    items: [] as TooltipPerson[],
  })
  #unsubscribe?: () => void

  #items: TooltipPerson[] = [] as TooltipPerson[]
  get items(): TooltipPerson[] { return this.#items }
  set items(value: TooltipPerson[]) {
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
    n0.setAttribute('data-slot', "animated-tooltip")
    root = n0
    const n1 = document.createComment('each')
    const n1list = keyed(n1, (person: any) => person.id, (person: any) => {
      const n2 = document.createElement('button')
      n2.setAttribute('type', "button")
      n2.setAttribute('data-slot', "animated-tooltip-item")
      n2.addEventListener('focus', () => controller.focusItem(person.id))
      n2.addEventListener('blur', () => controller.focusItem(null))
      const n3 = document.createComment('if')
      const n3show = toggle(n3, () => {
        const n4 = document.createElement('img')
        n4.setAttribute('data-slot', "animated-tooltip-image")
        n4.setAttribute('alt', "")
        n4.setAttribute('draggable', "false")
        n4.setAttribute('decoding', "async")
        return { nodes: [n4], update: () => {
          attr(n4, 'src', person.image)
        } }
      }, undefined)
      n2.append(n3)
      const n5 = document.createTextNode('')
      n2.append(n5)
      const n6 = document.createComment('if')
      const n6show = toggle(n6, () => {
        const n7 = document.createElement('span')
        n7.setAttribute('data-slot', "animated-tooltip-card")
        n7.setAttribute('role', "tooltip")
        const n8 = document.createElement('b')
        const n9 = document.createTextNode('')
        n8.append(n9)
        n7.append(n8)
        const n10 = document.createElement('small')
        const n11 = document.createTextNode('')
        n10.append(n11)
        n7.append(n10)
        return { nodes: [n7], update: () => {
          n9.data = text(person.name)
          n11.data = text(person.role)
        } }
      }, undefined)
      n2.append(n6)
      const update = (next: any) => {
        person = next
        attr(n2, 'data-id', person.id)
        attr(n2, 'aria-label', person.name + ', ' + person.role)
        n2.style.setProperty('--person-color', text(person.color))
        n3show(Boolean(person.image))
        n5.data = text(person.initials)
        n6show(Boolean(state.hovered === person.id))
      }
      update(person)
      return { node: n2, update }
    })
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      n1list(state.items)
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

export function defineAnimatedTooltip(tag = 'uv-animated-tooltip') {
  if (!customElements.get(tag)) customElements.define(tag, AnimatedTooltipElement)
}
