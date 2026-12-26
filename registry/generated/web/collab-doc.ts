// Generated from registry/collab-doc/collab-doc.spec.mjs: edit the spec, then run `pnpm generate`.
// A shared document: rename it in place (it saves), see who is editing, react, and read the comments beside it.
// <us-collab-doc>: set `heading`, `subheading`, `title`, `editors`, `reactions`, `comments`, `body` as properties, listen for "rename" (the event's detail).
import { createCollabDoc, type Avatar, type Reaction, type ThreadComment } from '@uispace/core/blocks/collab-doc'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import { defineEditable } from './editable'
import { defineStatus } from './status'
import { defineAvatarStack } from './avatar-stack'
import { defineReactionBar } from './reaction-bar'
import { defineCommentThread } from './comment-thread'

export class CollabDocElement extends HTMLElement {

  #controller = createCollabDoc({
    heading: undefined,
    subheading: undefined,
    title: undefined as unknown as string,
    editors: [] as Avatar[],
    reactions: [] as Reaction[],
    comments: [] as ThreadComment[],
    body: undefined,
    onRename: (detail) => this.dispatchEvent(new CustomEvent('rename', { detail })),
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

  #title: string = undefined as unknown as string
  get title(): string { return this.#title }
  set title(value: string) {
    this.#title = value
    this.#controller.setTitle(value)
  }

  #editors: Avatar[] = [] as Avatar[]
  get editors(): Avatar[] { return this.#editors }
  set editors(value: Avatar[]) {
    this.#editors = value
    this.#controller.setEditors(value)
  }

  #reactions: Reaction[] = [] as Reaction[]
  get reactions(): Reaction[] { return this.#reactions }
  set reactions(value: Reaction[]) {
    this.#reactions = value
    this.#controller.setReactions(value)
  }

  #comments: ThreadComment[] = [] as ThreadComment[]
  get comments(): ThreadComment[] { return this.#comments }
  set comments(value: ThreadComment[]) {
    this.#comments = value
    this.#controller.setComments(value)
  }

  #body?: string[]
  get body(): string[] | undefined { return this.#body }
  set body(value: string[] | undefined) {
    this.#body = value
    this.#controller.setBody(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineEditable()
    defineStatus()
    defineAvatarStack()
    defineReactionBar()
    defineCommentThread()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "collab-doc")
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
    n7.setAttribute('data-slot', "collab-doc-grid")
    const n8 = document.createElement('article')
    n8.setAttribute('data-slot', "collab-doc-page")
    const n9 = document.createElement('header')
    const n10 = document.createElement('us-editable') as any
    n10.addEventListener('valuechange', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.rename($event.value) })
    n9.append(n10)
    const n11 = document.createElement('div')
    const n12 = document.createElement('us-status') as any
    n11.append(n12)
    const n13 = document.createElement('us-avatar-stack') as any
    n11.append(n13)
    n9.append(n11)
    n8.append(n9)
    const n14 = document.createComment('each')
    const n14list = keyed(n14, (b: any) => b.id, (b: any) => {
      const n15 = document.createElement('p')
      const n16 = document.createTextNode('')
      n15.append(n16)
      const update = (next: any) => {
        b = next
        n16.data = text(b.t)
      }
      update(b)
      return { node: n15, update }
    })
    n8.append(n14)
    const n17 = document.createElement('footer')
    const n18 = document.createElement('us-reaction-bar') as any
    n17.append(n18)
    n8.append(n17)
    n7.append(n8)
    const n19 = document.createElement('us-comment-thread') as any
    n7.append(n19)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      if (n10.value !== (state.title)) n10.value = state.title
      if (n12.status !== (state.status)) n12.status = state.status
      if (n12.label !== (state.statusLabel)) n12.label = state.statusLabel
      if (n13.items !== (state.editors)) n13.items = state.editors
      if (n13.max !== (4)) n13.max = 4
      n14list(state.body)
      if (n18.reactions !== (state.reactions)) n18.reactions = state.reactions
      if (n19.comments !== (state.comments)) n19.comments = state.comments
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'collab-doc', controller: controller, agent: {'actions':{'rename':'Rename the document: pass the new title.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineCollabDoc(tag = 'us-collab-doc') {
  if (!customElements.get(tag)) customElements.define(tag, CollabDocElement)
}
