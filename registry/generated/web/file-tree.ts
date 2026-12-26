// Generated from registry/file-tree/file-tree.spec.mjs: edit the spec, then run `pnpm generate`.
// Folders and files; folders open with a smooth reveal, arrow keys move and open, Enter picks a file.
// <us-file-tree>: set `items` as properties, listen for "select" (the event's detail).
import { createFileTree, type FileNode } from '@uispace/core/file-tree'
import { attr, keyed, text } from '@uispace/web/render'

export class FileTreeElement extends HTMLElement {

  #controller = createFileTree({
    items: [] as FileNode[],
    onSelect: (detail) => this.dispatchEvent(new CustomEvent('select', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #items: FileNode[] = [] as FileNode[]
  get items(): FileNode[] { return this.#items }
  set items(value: FileNode[]) {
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
    n0.setAttribute('role', "tree")
    n0.setAttribute('aria-label', "Files")
    n0.setAttribute('data-slot', "file-tree")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createComment('each')
    const n1list = keyed(n1, (row: any) => row.id, (row: any) => {
      const n2 = document.createElement('button')
      n2.setAttribute('type', "button")
      n2.setAttribute('role', "treeitem")
      n2.setAttribute('data-slot', "file-tree-row")
      n2.addEventListener('click', () => controller.choose(row.id))
      const n3 = document.createElement('span')
      n3.setAttribute('data-slot', "file-tree-icon")
      n3.setAttribute('aria-hidden', "true")
      n2.append(n3)
      const n4 = document.createElement('span')
      n4.setAttribute('data-slot', "file-tree-name")
      const n5 = document.createTextNode('')
      n4.append(n5)
      n2.append(n4)
      const update = (next: any) => {
        row = next
        attr(n2, 'data-id', row.id)
        attr(n2, 'data-kind', row.folder ? 'folder' : 'file')
        attr(n2, 'data-ext', row.ext)
        attr(n2, 'aria-expanded', row.folder ? (row.open ? 'true' : 'false') : undefined)
        attr(n2, 'aria-selected', row.selected ? 'true' : 'false')
        attr(n2, 'tabindex', row.tabindex)
        n2.style.setProperty('--depth', text(row.depth))
        n5.data = text(row.name)
      }
      update(row)
      return { node: n2, update }
    })
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n1list(state.rows)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'file-tree', controller: controller, agent: {'actions':{'choose':'Pick a file: pass its id.'}} })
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

export function defineFileTree(tag = 'us-file-tree') {
  if (!customElements.get(tag)) customElements.define(tag, FileTreeElement)
}
