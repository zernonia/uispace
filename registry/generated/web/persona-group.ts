// Generated from registry/persona-group/persona-group.spec.mjs: edit the spec, then run `pnpm generate`.
// A room of personas that pays attention: everyone looks at whoever is speaking, or at the one you point at.
// <us-persona-group>: set `people`, `speaking`, `label` as properties, listen for "select" (the event's detail).
import { createPersonaGroup, type PersonaPerson } from '@uispace/core/persona-group'
import { attr, keyed, text } from '@uispace/web/render'

export class PersonaGroupElement extends HTMLElement {

  #controller = createPersonaGroup({
    people: [] as PersonaPerson[],
    speaking: undefined,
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

  #people: PersonaPerson[] = [] as PersonaPerson[]
  get people(): PersonaPerson[] { return this.#people }
  set people(value: PersonaPerson[]) {
    this.#people = value
    this.#controller.setPeople(value)
  }

  #speaking?: string | null
  get speaking(): string | null | undefined { return this.#speaking }
  set speaking(value: string | null | undefined) {
    this.#speaking = value
    this.#controller.setSpeaking(value)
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
    const n0 = document.createElement('ul')
    n0.setAttribute('data-slot', "persona-group")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createComment('each')
    const n1list = keyed(n1, (one: any) => one.id, (one: any) => {
      const n2 = document.createElement('li')
      const n3 = document.createElement('button')
      n3.setAttribute('type', "button")
      n3.setAttribute('data-slot', "persona-group-item")
      const n4 = document.createElement('span')
      n4.setAttribute('data-slot', "persona-group-face")
      const n5 = document.createElement('img')
      n5.setAttribute('data-slot', "persona-picture")
      n5.setAttribute('alt', "")
      n5.setAttribute('draggable', "false")
      n4.append(n5)
      n3.append(n4)
      const n6 = document.createElement('span')
      n6.setAttribute('data-slot', "persona-group-name")
      const n7 = document.createTextNode('')
      n6.append(n7)
      n3.append(n6)
      n2.append(n3)
      const update = (next: any) => {
        one = next
        attr(n3, 'data-id', one.id)
        attr(n3, 'data-speaking', one.speaking ? '' : undefined)
        attr(n3, 'aria-label', one.says)
        attr(n5, 'src', one.src)
        n7.data = text(one.text)
      }
      update(one)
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
    Reflect.set(root, Symbol.for('uispace'), { name: 'persona-group', controller: controller, agent: {'actions':[]} })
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

export function definePersonaGroup(tag = 'us-persona-group') {
  if (!customElements.get(tag)) customElements.define(tag, PersonaGroupElement)
}
