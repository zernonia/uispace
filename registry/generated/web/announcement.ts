// Generated from registry/announcement/announcement.spec.mjs: edit the spec, then run `pnpm generate`.
// A pill that links to news ("New · Page templates are here →"), with a light running across it.
// <us-announcement>: set `href` as properties, listen for  (the event's detail); children fill slot="tag", the content.
import { createAnnouncement } from '@uispace/core/announcement'
import { attr, slotted } from '@uispace/web/render'

export class AnnouncementElement extends HTMLElement {

  #given?: Node[]
  #controller = createAnnouncement({
    href: undefined,
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #href?: string
  get href(): string | undefined { return this.#href }
  set href(value: string | undefined) {
    this.#href = value
    this.#controller.setHref(value)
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
    const n0 = document.createElement('a')
    n0.setAttribute('data-slot', "announcement")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('span')
    n1.setAttribute('data-slot', "announcement-tag")
    const n2 = document.createElement('span')
    n2.style.display = 'contents'
    const n2given = slotted(given, 'tag')
    const n2render = n2given.length ? () => n2given : undefined
    if (!n2render) (() => {

      n2.append()
      return () => {
      }
    })()
    if (n2render) n2.append(...[n2render()].flat())
    n1.append(n2)
    n0.append(n1)
    const n3 = document.createElement('span')
    n3.setAttribute('data-slot', "announcement-title")
    const n4 = document.createElement('span')
    n4.style.display = 'contents'
    const n4given = slotted(given, 'default')
    const n4render = n4given.length ? () => n4given : undefined
    if (!n4render) (() => {

      n4.append()
      return () => {
      }
    })()
    if (n4render) n4.append(...[n4render()].flat())
    n3.append(n4)
    n0.append(n3)
    const n5 = document.createElement('span')
    n5.setAttribute('data-slot', "announcement-arrow")
    n5.setAttribute('aria-hidden', "true")
    const n6 = document.createTextNode("→")
    n5.append(n6)
    n0.append(n5)
    const update = () => {
      state = controller.getState()
      attr(n0, 'href', state.href ?? '#')
      attr(n0, 'class', (this.className || undefined))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'announcement', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineAnnouncement(tag = 'us-announcement') {
  if (!customElements.get(tag)) customElements.define(tag, AnnouncementElement)
}
