// Generated from registry/dev-explorer/dev-explorer.spec.mjs: edit the spec, then run `pnpm generate`.
// A code explorer: a file tree beside the open file, with its path as a breadcrumb.
// <us-dev-explorer>: set `heading`, `subheading`, `files`, `contents`, `open` as properties, listen for "select" (the event's detail).
import { createDevExplorer, type FileNode } from '@uispace/core/blocks/dev-explorer'
import { attr, text, toggle } from '@uispace/web/render'
import { defineFileTree } from './file-tree'
import { defineBreadcrumb } from './breadcrumb'
import { defineCodeBlock } from './code-block'

export class DevExplorerElement extends HTMLElement {

  #controller = createDevExplorer({
    heading: undefined,
    subheading: undefined,
    files: [] as FileNode[],
    contents: undefined as unknown as Record<string, string>,
    open: undefined,
    onSelect: (detail) => this.dispatchEvent(new CustomEvent('select', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #heading?: string
  get heading(): string | undefined { return this.#heading }
  set heading(value: string | undefined) {
    this.#heading = value
    this.#controller.setHeading(value)
  }

  #subheading?: string
  get subheading(): string | undefined { return this.#subheading }
  set subheading(value: string | undefined) {
    this.#subheading = value
    this.#controller.setSubheading(value)
  }

  #files: FileNode[] = [] as FileNode[]
  get files(): FileNode[] { return this.#files }
  set files(value: FileNode[]) {
    this.#files = value
    this.#controller.setFiles(value)
  }

  #contents: Record<string, string> = undefined as unknown as Record<string, string>
  get contents(): Record<string, string> { return this.#contents }
  set contents(value: Record<string, string>) {
    this.#contents = value
    this.#controller.setContents(value)
  }

  #open?: string
  get open(): string | undefined { return this.#open }
  set open(value: string | undefined) {
    this.#open = value
    this.#controller.setOpen(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineFileTree()
    defineBreadcrumb()
    defineCodeBlock()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "dev-explorer")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createComment('if')
    const n1show = toggle(n1, () => {
      const n2 = document.createElement('header')
      n2.setAttribute('data-slot', "block-head")
      const n3 = document.createElement('h2')
      const n4 = document.createTextNode('')
      n3.append(n4)
      n2.append(n3)
      const n5 = document.createElement('p')
      const n6 = document.createTextNode('')
      n5.append(n6)
      n2.append(n5)
      return { nodes: [n2], update: () => {
        n4.data = text(state.heading)
        n6.data = text(state.subheading)
      } }
    }, undefined)
    n0.append(n1)
    const n7 = document.createElement('div')
    n7.setAttribute('data-slot', "dev-explorer-grid")
    const n8 = document.createElement('article')
    n8.setAttribute('data-slot', "block-panel")
    n8.setAttribute('data-panel', "files")
    const n9 = document.createElement('header')
    n9.setAttribute('data-slot', "block-panel-head")
    const n10 = document.createElement('h3')
    const n11 = document.createTextNode("Files")
    n10.append(n11)
    n9.append(n10)
    n8.append(n9)
    const n12 = document.createElement('us-file-tree') as any
    n12.addEventListener('select', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.select($event.id, $event.path) })
    n8.append(n12)
    n7.append(n8)
    const n13 = document.createElement('article')
    n13.setAttribute('data-slot', "block-panel")
    n13.setAttribute('data-panel', "code")
    const n14 = document.createElement('header')
    n14.setAttribute('data-slot', "block-panel-head")
    const n15 = document.createElement('h3')
    const n16 = document.createTextNode('')
    n15.append(n16)
    n14.append(n15)
    n13.append(n14)
    const n17 = document.createElement('us-breadcrumb') as any
    n13.append(n17)
    const n18 = document.createElement('us-code-block') as any
    n13.append(n18)
    n7.append(n13)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      if (n12.items !== (state.files)) n12.items = state.files
      n16.data = text(state.filename)
      if (n17.items !== (state.crumbs)) n17.items = state.crumbs
      if (n18.code !== (state.code)) n18.code = state.code
      if (n18.filename !== (state.filename)) n18.filename = state.filename
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'dev-explorer', controller: controller, agent: {'actions':{'select':'Open a file: pass its id and its path.'}} })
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

export function defineDevExplorer(tag = 'us-dev-explorer') {
  if (!customElements.get(tag)) customElements.define(tag, DevExplorerElement)
}
