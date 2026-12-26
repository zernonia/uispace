// Generated from registry/shortcut-list/shortcut-list.spec.mjs: edit the spec, then run `pnpm generate`.
// A keyboard shortcut sheet in groups, filtered as you type with the matching words marked.
// <us-shortcut-list>: set `groups`, `placeholder` as properties, listen for  (the event's detail).
import { createShortcutList, type ShortcutGroup } from '@uispace/core/shortcut-list'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class ShortcutListElement extends HTMLElement {

  #controller = createShortcutList({
    groups: [] as ShortcutGroup[],
    placeholder: undefined,
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #groups: ShortcutGroup[] = [] as ShortcutGroup[]
  get groups(): ShortcutGroup[] { return this.#groups }
  set groups(value: ShortcutGroup[]) {
    this.#groups = value
    this.#controller.setGroups(value)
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
    n0.setAttribute('data-slot', "shortcut-list")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('input')
    n1.setAttribute('type', "search")
    n1.setAttribute('data-slot', "shortcut-list-search")
    n0.append(n1)
    const n2 = document.createComment('each')
    const n2list = keyed(n2, (g: any) => g.id, (g: any) => {
      const n3 = document.createElement('section')
      n3.setAttribute('data-slot', "shortcut-list-group")
      const n4 = document.createElement('h3')
      const n5 = document.createTextNode('')
      n4.append(n5)
      n3.append(n4)
      const n6 = document.createElement('ul')
      const n7 = document.createComment('each')
      const n7list = keyed(n7, (it: any) => it.id, (it: any) => {
        const n8 = document.createElement('li')
        n8.setAttribute('data-slot', "shortcut-list-item")
        const n9 = document.createElement('span')
        const n10 = document.createTextNode('')
        n9.append(n10)
        const n11 = document.createElement('mark')
        const n12 = document.createTextNode('')
        n11.append(n12)
        n9.append(n11)
        const n13 = document.createTextNode('')
        n9.append(n13)
        n8.append(n9)
        const n14 = document.createElement('span')
        n14.setAttribute('data-slot', "shortcut-list-keys")
        const n15 = document.createComment('each')
        const n15list = keyed(n15, (k: any) => k.id, (k: any) => {
          const n16 = document.createElement('kbd')
          n16.setAttribute('data-slot', "kbd")
          const n17 = document.createTextNode('')
          n16.append(n17)
          const update = (next: any) => {
            k = next
            n17.data = text(k.k)
          }
          update(k)
          return { node: n16, update }
        })
        n14.append(n15)
        n8.append(n14)
        const update = (next: any) => {
          it = next
          n8.style.setProperty('--i', text(it.i))
          n10.data = text(it.before)
          n12.data = text(it.hit)
          n13.data = text(it.after)
          n15list(it.keys)
        }
        update(it)
        return { node: n8, update }
      })
      n6.append(n7)
      n3.append(n6)
      const update = (next: any) => {
        g = next
        n5.data = text(g.label)
        n7list(g.items)
      }
      update(g)
      return { node: n3, update }
    })
    n0.append(n2)
    const n18 = document.createComment('if')
    const n18show = toggle(n18, () => {
      const n19 = document.createElement('p')
      n19.setAttribute('data-slot', "shortcut-list-empty")
      const n20 = document.createTextNode("No shortcut matches “")
      n19.append(n20)
      const n21 = document.createTextNode('')
      n19.append(n21)
      const n22 = document.createTextNode("”.")
      n19.append(n22)
      return { nodes: [n19], update: () => {
        n21.data = text(state.q)
      } }
    }, undefined)
    n0.append(n18)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      attr(n1, 'placeholder', state.placeholder)
      attr(n1, 'aria-label', state.placeholder)
      n2list(state.groups)
      n18show(Boolean(state.none))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'shortcut-list', controller: controller, agent: {'actions':{'search':'Filter the shortcuts: pass the search text.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineShortcutList(tag = 'us-shortcut-list') {
  if (!customElements.get(tag)) customElements.define(tag, ShortcutListElement)
}
