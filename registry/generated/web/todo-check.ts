// Generated from registry/todo-check/todo-check.spec.mjs: edit the spec, then run `pnpm generate`.
// A checklist: ticks draw themselves and a line sweeps through finished items.
// <us-todo-check>: set `items` as properties, listen for "toggle" (the event's detail).
import { createTodoCheck, type Todo } from '@uispace/core/todo-check'
import { attr, keyed, text } from '@uispace/web/render'

export class TodoCheckElement extends HTMLElement {

  #controller = createTodoCheck({
    items: [] as Todo[],
    onToggle: (detail) => this.dispatchEvent(new CustomEvent('toggle', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #items: Todo[] = [] as Todo[]
  get items(): Todo[] { return this.#items }
  set items(value: Todo[]) {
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
    n0.setAttribute('data-slot', "todo-check")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('ul')
    n1.setAttribute('data-slot', "todo-check-list")
    const n2 = document.createComment('each')
    const n2list = keyed(n2, (item: any) => item.id, (item: any) => {
      const n3 = document.createElement('li')
      n3.setAttribute('data-slot', "todo-check-item")
      const n4 = document.createElement('button')
      n4.setAttribute('type', "button")
      n4.setAttribute('role', "checkbox")
      n4.setAttribute('data-slot', "todo-check-box")
      n4.addEventListener('click', () => controller.toggle(item.id))
      n3.append(n4)
      const n5 = document.createElement('span')
      n5.setAttribute('data-slot', "todo-check-label")
      const n6 = document.createTextNode('')
      n5.append(n6)
      n3.append(n5)
      const update = (next: any) => {
        item = next
        attr(n3, 'data-done', item.done ? '' : undefined)
        attr(n4, 'aria-checked', item.done ? 'true' : 'false')
        attr(n4, 'aria-label', item.label)
        n6.data = text(item.label)
      }
      update(item)
      return { node: n3, update }
    })
    n1.append(n2)
    n0.append(n1)
    const n7 = document.createElement('p')
    n7.setAttribute('data-slot', "todo-check-summary")
    n7.setAttribute('aria-live', "polite")
    const n8 = document.createTextNode('')
    n7.append(n8)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n2list(state.items)
      n8.data = text(state.summary)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'todo-check', controller: controller, agent: {'actions':{'toggle':'Tick or untick an item: pass its id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineTodoCheck(tag = 'us-todo-check') {
  if (!customElements.get(tag)) customElements.define(tag, TodoCheckElement)
}
