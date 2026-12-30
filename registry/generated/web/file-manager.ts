// Generated from registry/file-manager/file-manager.spec.mjs: edit the spec, then run `pnpm generate`.
// A file manager: the tree, details of the file picked, and an upload area whose files join an Uploads folder.
// <us-file-manager>: set `heading`, `subheading`, `files`, `send` as properties, listen for "add", "upload", "open" (the event's detail).
import { createFileManager, type FileNode, type SendFile } from '@uispace/core/blocks/file-manager'
import { attr, text, toggle } from '@uispace/web/render'
import { defineFileTree } from './file-tree'
import { defineDataList } from './data-list'
import { defineFileUpload } from './file-upload'

export class FileManagerElement extends HTMLElement {

  #controller = createFileManager({
    heading: undefined,
    subheading: undefined,
    files: [] as FileNode[],
    send: undefined,
    onAdd: (detail) => this.dispatchEvent(new CustomEvent('add', { detail })),
    onUpload: (detail) => this.dispatchEvent(new CustomEvent('upload', { detail })),
    onOpen: (detail) => this.dispatchEvent(new CustomEvent('open', { detail })),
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

  #send?: SendFile
  get send(): SendFile | undefined { return this.#send }
  set send(value: SendFile | undefined) {
    this.#send = value
    this.#controller.setSend(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineFileTree()
    defineDataList()
    defineFileUpload()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "file-manager")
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
    n7.setAttribute('data-slot', "file-manager-grid")
    const n8 = document.createElement('article')
    n8.setAttribute('data-slot', "block-panel")
    n8.setAttribute('data-panel', "files")
    const n9 = document.createElement('header')
    n9.setAttribute('data-slot', "block-panel-head")
    const n10 = document.createElement('h3')
    const n11 = document.createTextNode("Files")
    n10.append(n11)
    n9.append(n10)
    const n12 = document.createElement('span')
    n12.setAttribute('data-slot', "block-note")
    const n13 = document.createTextNode('')
    n12.append(n13)
    n9.append(n12)
    n8.append(n9)
    const n14 = document.createElement('us-file-tree') as any
    n14.addEventListener('select', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.select($event.id, $event.path) })
    n8.append(n14)
    n7.append(n8)
    const n15 = document.createElement('div')
    n15.setAttribute('data-slot', "file-manager-side")
    const n16 = document.createElement('article')
    n16.setAttribute('data-slot', "block-panel")
    n16.setAttribute('data-panel', "details")
    const n17 = document.createElement('header')
    n17.setAttribute('data-slot', "block-panel-head")
    const n18 = document.createElement('h3')
    const n19 = document.createTextNode("Details")
    n18.append(n19)
    n17.append(n18)
    n16.append(n17)
    const n20 = document.createComment('if')
    const n20show = toggle(n20, () => {
      const n21 = document.createElement('us-data-list') as any
      return { nodes: [n21], update: () => {
        if (n21.items !== (state.details)) n21.items = state.details
      } }
    }, () => {
      const n22 = document.createElement('p')
      n22.setAttribute('data-slot', "block-note")
      const n23 = document.createTextNode("Pick a file to see its details.")
      n22.append(n23)
      return { nodes: [n22], update: () => {
      } }
    })
    n16.append(n20)
    n15.append(n16)
    const n24 = document.createElement('article')
    n24.setAttribute('data-slot', "block-panel")
    n24.setAttribute('data-panel', "upload")
    const n25 = document.createElement('header')
    n25.setAttribute('data-slot', "block-panel-head")
    const n26 = document.createElement('h3')
    const n27 = document.createTextNode("Upload")
    n26.append(n27)
    n25.append(n26)
    n24.append(n25)
    const n28 = document.createElement('us-file-upload') as any
    n28.hint = "Anything up to 10 MB"
    n28.addEventListener('add', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.added($event.file) })
    n28.addEventListener('upload', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.upload($event) })
    n24.append(n28)
    n15.append(n24)
    n7.append(n15)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      n13.data = text(state.count)
      if (n14.items !== (state.files)) n14.items = state.files
      n20show(Boolean(state.picked))
      if (n28.send !== (state.send)) n28.send = state.send
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'file-manager', controller: controller, agent: {'actions':{'select':'Show a file’s details: pass its id and its path.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineFileManager(tag = 'us-file-manager') {
  if (!customElements.get(tag)) customElements.define(tag, FileManagerElement)
}
