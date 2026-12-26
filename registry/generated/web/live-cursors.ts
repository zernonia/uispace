// Generated from registry/live-cursors/live-cursors.spec.mjs: edit the spec, then run `pnpm generate`.
// Live cursors: teammates’ pointers drift over a shared canvas with their names, gliding on springs to wherever they look next; yours gets a label when you move in.
// <us-live-cursors>: set `peers`, `you` as properties, listen for  (the event's detail); children fill the content.
import { createLiveCursors, type Peer } from '@uispace/core/live-cursors'
import { attr, keyed, slotted, text } from '@uispace/web/render'

export class LiveCursorsElement extends HTMLElement {

  #given?: Node[]
  #controller = createLiveCursors({
    peers: [] as Peer[],
    you: undefined,
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #peers: Peer[] = [] as Peer[]
  get peers(): Peer[] { return this.#peers }
  set peers(value: Peer[]) {
    this.#peers = value
    this.#controller.setPeers(value)
  }

  #you?: string
  get you(): string | undefined { return this.#you }
  set you(value: string | undefined) {
    this.#you = value
    this.#controller.setYou(value)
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
    n0.setAttribute('data-slot', "live-cursors")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "live-cursors-area")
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
    const n3 = document.createComment('each')
    const n3list = keyed(n3, (p: any) => p.id, (p: any) => {
      const n4 = document.createElement('span')
      n4.setAttribute('data-slot', "live-cursors-peer")
      n4.setAttribute('aria-hidden', "true")
      const n5 = document.createElement('i')
      n4.append(n5)
      const n6 = document.createElement('b')
      const n7 = document.createTextNode('')
      n6.append(n7)
      n4.append(n6)
      const update = (next: any) => {
        p = next
        n4.style.setProperty('--hue', text(p.hue))
        n7.data = text(p.name)
      }
      update(p)
      return { node: n4, update }
    })
    n1.append(n3)
    const n8 = document.createElement('span')
    n8.setAttribute('data-slot', "live-cursors-you")
    n8.setAttribute('aria-hidden', "true")
    const n9 = document.createElement('b')
    const n10 = document.createTextNode('')
    n9.append(n10)
    n8.append(n9)
    n1.append(n8)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      attr(n1, 'data-me', state.me ? '' : undefined)
      n3list(state.peers)
      n10.data = text(state.you)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'live-cursors', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineLiveCursors(tag = 'us-live-cursors') {
  if (!customElements.get(tag)) customElements.define(tag, LiveCursorsElement)
}
