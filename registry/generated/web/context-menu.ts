// Generated from registry/context-menu/context-menu.spec.mjs: edit the spec, then run `pnpm generate`.
// Right-click, long-press or Shift+F10 on an area for a menu at the pointer; arrows, Enter and Escape work.
// <us-context-menu>: set `items` as properties, listen for "select" (the event's detail); children fill the content.
import { createContextMenu, type MenuEntry } from '@uispace/core/context-menu'
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'

export class ContextMenuElement extends HTMLElement {

  #given?: Node[]
  #controller = createContextMenu({
    items: undefined,
    onSelect: (detail) => this.dispatchEvent(new CustomEvent('select', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #items?: MenuEntry[]
  get items(): MenuEntry[] | undefined { return this.#items }
  set items(value: MenuEntry[] | undefined) {
    this.#items = value
    this.#controller.setItems(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "context-menu")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "context-menu-target")
    n1.setAttribute('tabindex', "0")
    n1.setAttribute('aria-haspopup', "menu")
    const n2 = document.createElement('span')
    n2.style.display = 'contents'
    const n2given = slotted(given, 'default')
    const n2render = n2given.length ? () => n2given : undefined
    if (!n2render) (() => {

      n2.append()
      return () => {
      }
    })()
    if (n2render) n2.append(...[n2render()].flat())
    n1.append(n2)
    n0.append(n1)
    const n3 = document.createComment('if')
    const n3show = toggle(n3, () => {
      const n4 = document.createElement('div')
      n4.setAttribute('role', "menu")
      n4.setAttribute('tabindex', "-1")
      n4.setAttribute('data-slot', "context-menu-content")
      const n5 = document.createComment('each')
      const n5list = keyed(n5, (row: any) => row.id, (row: any) => {
        const n6 = document.createElement('div')
        n6.setAttribute('role', "none")
        n6.setAttribute('data-slot', "context-menu-row")
        const n7 = document.createComment('if')
        const n7show = toggle(n7, () => {
          const n8 = document.createElement('div')
          n8.setAttribute('role', "separator")
          n8.setAttribute('data-slot', "context-menu-separator")
          return { nodes: [n8], update: () => {
          } }
        }, () => {
          const n9 = document.createElement('button')
          n9.setAttribute('type', "button")
          n9.setAttribute('role', "menuitem")
          n9.setAttribute('tabindex', "-1")
          n9.setAttribute('data-slot', "context-menu-item")
          n9.addEventListener('click', () => controller.select(row.id))
          n9.addEventListener('pointerenter', () => controller.hover(row.id))
          const n10 = document.createElement('span')
          const n11 = document.createTextNode('')
          n10.append(n11)
          n9.append(n10)
          const n12 = document.createComment('if')
          const n12show = toggle(n12, () => {
            const n13 = document.createElement('kbd')
            n13.setAttribute('data-slot', "context-menu-shortcut")
            const n14 = document.createTextNode('')
            n13.append(n14)
            return { nodes: [n13], update: () => {
              n14.data = text(row.shortcut ?? '')
            } }
          }, undefined)
          n9.append(n12)
          return { nodes: [n9], update: () => {
            attr(n9, 'data-highlighted', row.highlighted ? '' : undefined)
            attr(n9, 'data-danger', row.danger ? '' : undefined)
            n9.toggleAttribute('disabled', Boolean(row.disabled))
            n11.data = text(row.label ?? '')
            n12show(Boolean(row.shortcut))
          } }
        })
        n6.append(n7)
        const update = (next: any) => {
          row = next
          n7show(Boolean(row.separator))
        }
        update(row)
        return { node: n6, update }
      })
      n4.append(n5)
      return { nodes: [n4], update: () => {
        n4.style.setProperty('--menu-x', text(state.x + 'px'))
        n4.style.setProperty('--menu-y', text(state.y + 'px'))
        n5list(state.rows)
      } }
    }, undefined)
    n0.append(n3)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n3show(Boolean(state.open))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'context-menu', controller: controller, agent: {'actions':{'select':'Choose a menu item: pass its id.','close':'Close the menu.'}} })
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

export function defineContextMenu(tag = 'us-context-menu') {
  if (!customElements.get(tag)) customElements.define(tag, ContextMenuElement)
}
