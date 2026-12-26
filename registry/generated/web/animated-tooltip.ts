// Generated from registry/animated-tooltip/animated-tooltip.spec.mjs: edit the spec, then run `pnpm generate`.
// A row of avatars; hovering one springs up a name card that swings with the pointer like it hangs from a thread.
// <us-animated-tooltip>: set `items` as properties, listen for  (the event's detail).
import { createAnimatedTooltip, type TooltipPerson } from '@uispace/core/animated-tooltip'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class AnimatedTooltipElement extends HTMLElement {

  #controller = createAnimatedTooltip({
    items: [] as TooltipPerson[],
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #items: TooltipPerson[] = [] as TooltipPerson[]
  get items(): TooltipPerson[] { return this.#items }
  set items(value: TooltipPerson[]) {
    this.#items = value
    this.#controller.setItems(value)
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
    n0.setAttribute('data-slot', "animated-tooltip")
    n0.setAttribute('data-us', "")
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
      const n5 = document.createElement('span')
      n5.setAttribute('aria-hidden', "true")
      const n6 = document.createTextNode('')
      n5.append(n6)
      n2.append(n5)
      const n7 = document.createElement('span')
      n7.setAttribute('data-slot', "sr-only")
      const n8 = document.createTextNode('')
      n7.append(n8)
      n2.append(n7)
      const n9 = document.createComment('if')
      const n9show = toggle(n9, () => {
        const n10 = document.createElement('span')
        n10.setAttribute('data-slot', "animated-tooltip-card")
        n10.setAttribute('role', "tooltip")
        const n11 = document.createElement('b')
        const n12 = document.createTextNode('')
        n11.append(n12)
        n10.append(n11)
        const n13 = document.createElement('small')
        const n14 = document.createTextNode('')
        n13.append(n14)
        n10.append(n13)
        return { nodes: [n10], update: () => {
          n12.data = text(person.name)
          n14.data = text(person.role)
        } }
      }, undefined)
      n2.append(n9)
      const update = (next: any) => {
        person = next
        attr(n2, 'data-id', person.id)
        n2.style.setProperty('--person-color', text(person.color))
        n3show(Boolean(person.image))
        n6.data = text(person.initials)
        n8.data = text(person.name + ', ' + person.role)
        n9show(Boolean(state.hovered === person.id))
      }
      update(person)
      return { node: n2, update }
    })
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n1list(state.items)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'animated-tooltip', controller: controller, agent: {'actions':{'focusItem':'Show the name card of one avatar: pass its id, or null to hide it.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineAnimatedTooltip(tag = 'us-animated-tooltip') {
  if (!customElements.get(tag)) customElements.define(tag, AnimatedTooltipElement)
}
