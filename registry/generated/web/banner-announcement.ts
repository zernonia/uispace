// Generated from registry/banner-announcement/banner-announcement.spec.mjs: edit the spec, then run `pnpm generate`.
// An announcement bar for the top of a page: a tag with a sheen, a line and a link; closing it folds the bar away.
// <us-banner-announcement>: set `tag`, `text`, `link`, `persistent` as properties, listen for "action", "dismiss" (the event's detail).
import { createBannerAnnouncement } from '@uispace/core/blocks/banner-announcement'
import { attr, text, toggle } from '@uispace/web/render'

export class BannerAnnouncementElement extends HTMLElement {

  #controller = createBannerAnnouncement({
    tag: undefined,
    text: undefined as unknown as string,
    link: undefined,
    persistent: undefined,
    onAction: (detail) => this.dispatchEvent(new CustomEvent('action', { detail })),
    onDismiss: (detail) => this.dispatchEvent(new CustomEvent('dismiss', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #tag?: string
  get tag(): string | undefined { return this.#tag }
  set tag(value: string | undefined) {
    this.#tag = value
    this.#controller.setTag(value)
  }

  #text: string = undefined as unknown as string
  get text(): string { return this.#text }
  set text(value: string) {
    this.#text = value
    this.#controller.setText(value)
  }

  #link?: string
  get link(): string | undefined { return this.#link }
  set link(value: string | undefined) {
    this.#link = value
    this.#controller.setLink(value)
  }

  #persistent?: boolean
  get persistent(): boolean | undefined { return this.#persistent }
  set persistent(value: boolean | undefined) {
    this.#persistent = value
    this.#controller.setPersistent(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "banner-announcement")
    n0.setAttribute('data-block', "")
    n0.setAttribute('aria-label', "Announcement")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createComment('if')
    const n1show = toggle(n1, () => {
      const n2 = document.createElement('div')
      n2.setAttribute('data-slot', "banner-announcement-fold")
      const n3 = document.createElement('div')
      n3.setAttribute('data-slot', "banner-announcement-bar")
      const n4 = document.createComment('if')
      const n4show = toggle(n4, () => {
        const n5 = document.createElement('span')
        n5.setAttribute('data-slot', "banner-announcement-tag")
        const n6 = document.createTextNode('')
        n5.append(n6)
        return { nodes: [n5], update: () => {
          n6.data = text(state.tag)
        } }
      }, undefined)
      n3.append(n4)
      const n7 = document.createElement('p')
      const n8 = document.createTextNode('')
      n7.append(n8)
      n3.append(n7)
      const n9 = document.createComment('if')
      const n9show = toggle(n9, () => {
        const n10 = document.createElement('button')
        n10.setAttribute('type', "button")
        n10.setAttribute('data-slot', "banner-announcement-link")
        n10.addEventListener('click', () => controller.act())
        const n11 = document.createTextNode('')
        n10.append(n11)
        const n12 = document.createElement('span')
        n12.setAttribute('aria-hidden', "true")
        const n13 = document.createTextNode(" →")
        n12.append(n13)
        n10.append(n12)
        return { nodes: [n10], update: () => {
          n11.data = text(state.link)
        } }
      }, undefined)
      n3.append(n9)
      const n14 = document.createComment('if')
      const n14show = toggle(n14, () => {
        const n15 = document.createElement('button')
        n15.setAttribute('type', "button")
        n15.setAttribute('data-slot', "banner-announcement-close")
        n15.setAttribute('aria-label', "Dismiss announcement")
        n15.addEventListener('click', () => controller.dismiss())
        const n16 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
        n16.setAttribute('viewBox', "0 0 24 24")
        n16.setAttribute('fill', "none")
        n16.setAttribute('stroke', "currentColor")
        n16.setAttribute('stroke-width', "2")
        n16.setAttribute('aria-hidden', "true")
        const n17 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
        n17.setAttribute('d', "M18 6 6 18M6 6l12 12")
        n16.append(n17)
        n15.append(n16)
        return { nodes: [n15], update: () => {
        } }
      }, undefined)
      n3.append(n14)
      n2.append(n3)
      return { nodes: [n2], update: () => {
        n4show(Boolean(state.tag))
        n8.data = text(state.text)
        n9show(Boolean(state.link))
        n14show(Boolean(!state.persistent))
      } }
    }, undefined)
    n0.append(n1)
    const n18 = document.createComment('if')
    const n18show = toggle(n18, () => {
      const n19 = document.createElement('p')
      n19.setAttribute('data-slot', "banner-announcement-gone")
      n19.setAttribute('role', "status")
      const n20 = document.createTextNode("Announcement dismissed. ")
      n19.append(n20)
      const n21 = document.createElement('button')
      n21.setAttribute('type', "button")
      n21.addEventListener('click', () => controller.show())
      const n22 = document.createTextNode("Show it again")
      n21.append(n22)
      n19.append(n21)
      return { nodes: [n19], update: () => {
      } }
    }, undefined)
    n0.append(n18)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-closing', state.closing ? '' : undefined)
      attr(n0, 'data-closed', state.closed ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(!state.closed))
      n18show(Boolean(state.closed))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'banner-announcement', controller: controller, agent: {'actions':{'act':'Follow the banner’s link.','dismiss':'Close the banner.','show':'Bring a closed banner back.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineBannerAnnouncement(tag = 'us-banner-announcement') {
  if (!customElements.get(tag)) customElements.define(tag, BannerAnnouncementElement)
}
