// Generated from registry/activity-feed/activity-feed.spec.mjs: edit the spec, then run `pnpm generate`.
// An activity feed: it loads, then shows who did what with reactions; Load more fetches the next page.
// <us-activity-feed>: set `heading`, `subheading`, `items`, `pageSize`, `delay` as properties, listen for "more" (the event's detail).
import { createActivityFeed, type FeedItem } from '@uispace/core/blocks/activity-feed'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import { defineRelativeTime } from './relative-time'
import { defineReactionBar } from './reaction-bar'
import { defineLoader } from './loader'

export class ActivityFeedElement extends HTMLElement {

  #controller = createActivityFeed({
    heading: undefined,
    subheading: undefined,
    items: [] as FeedItem[],
    pageSize: undefined,
    delay: undefined,
    onMore: (detail) => this.dispatchEvent(new CustomEvent('more', { detail })),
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

  #items: FeedItem[] = [] as FeedItem[]
  get items(): FeedItem[] { return this.#items }
  set items(value: FeedItem[]) {
    this.#items = value
    this.#controller.setItems(value)
  }

  #pageSize?: number
  get pageSize(): number | undefined { return this.#pageSize }
  set pageSize(value: number | undefined) {
    this.#pageSize = value
    this.#controller.setPageSize(value)
  }

  #delay?: number
  get delay(): number | undefined { return this.#delay }
  set delay(value: number | undefined) {
    this.#delay = value
    this.#controller.setDelay(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineRelativeTime()
    defineReactionBar()
    defineLoader()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "activity-feed")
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
    n7.setAttribute('data-slot', "activity-feed-card")
    const n8 = document.createElement('ul')
    const n9 = document.createComment('each')
    const n9list = keyed(n9, (x: any) => x.id, (x: any) => {
      const n10 = document.createElement('li')
      const n11 = document.createElement('span')
      n11.setAttribute('data-slot', "social-post-avatar")
      n11.setAttribute('aria-hidden', "true")
      const n12 = document.createComment('if')
      const n12show = toggle(n12, () => {
        const n13 = document.createElement('img')
        n13.setAttribute('alt', "")
        n13.setAttribute('decoding', "async")
        return { nodes: [n13], update: () => {
          attr(n13, 'src', x.avatar)
        } }
      }, undefined)
      n11.append(n12)
      const n14 = document.createTextNode('')
      n11.append(n14)
      n10.append(n11)
      const n15 = document.createElement('div')
      const n16 = document.createElement('p')
      const n17 = document.createElement('b')
      const n18 = document.createTextNode('')
      n17.append(n18)
      n16.append(n17)
      const n19 = document.createTextNode(" ")
      n16.append(n19)
      const n20 = document.createTextNode('')
      n16.append(n20)
      const n21 = document.createTextNode(" ")
      n16.append(n21)
      const n22 = document.createElement('b')
      const n23 = document.createTextNode('')
      n22.append(n23)
      n16.append(n22)
      n15.append(n16)
      const n24 = document.createElement('small')
      const n25 = document.createElement('us-relative-time') as any
      n24.append(n25)
      n15.append(n24)
      const n26 = document.createElement('us-reaction-bar') as any
      n15.append(n26)
      n10.append(n15)
      const update = (next: any) => {
        x = next
        n12show(Boolean(x.avatar))
        n14.data = text(x.initials)
        n18.data = text(x.who)
        n20.data = text(x.action)
        n23.data = text(x.target)
        if (n25.date !== (x.at)) n25.date = x.at
        if (n26.reactions !== (x.reactions)) n26.reactions = x.reactions
      }
      update(x)
      return { node: n10, update }
    })
    n8.append(n9)
    n7.append(n8)
    const n27 = document.createComment('if')
    const n27show = toggle(n27, () => {
      const n28 = document.createElement('div')
      n28.setAttribute('data-slot', "activity-feed-loading")
      const n29 = document.createElement('us-loader') as any
      n29.label = "Loading activity"
      n29.size = "sm"
      n28.append(n29)
      return { nodes: [n28], update: () => {
      } }
    }, undefined)
    n7.append(n27)
    const n30 = document.createComment('if')
    const n30show = toggle(n30, () => {
      const n31 = document.createElement('button')
      n31.setAttribute('type', "button")
      n31.setAttribute('data-slot', "button")
      n31.setAttribute('data-variant', "outline")
      n31.addEventListener('click', () => controller.more())
      const n32 = document.createTextNode('')
      n31.append(n32)
      return { nodes: [n31], update: () => {
        n31.toggleAttribute('disabled', Boolean(state.loading))
        n32.data = text(state.moreLabel)
      } }
    }, undefined)
    n7.append(n30)
    const n33 = document.createComment('if')
    const n33show = toggle(n33, () => {
      const n34 = document.createElement('p')
      n34.setAttribute('data-slot', "block-note")
      const n35 = document.createTextNode("That’s everything.")
      n34.append(n35)
      return { nodes: [n34], update: () => {
      } }
    }, undefined)
    n7.append(n33)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      attr(n7, 'aria-busy', state.loading ? 'true' : 'false')
      n9list(state.list)
      n27show(Boolean(state.loading))
      n30show(Boolean(state.more))
      n33show(Boolean(state.end))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'activity-feed', controller: controller, agent: {'actions':{'more':'Load the next page of activity.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineActivityFeed(tag = 'us-activity-feed') {
  if (!customElements.get(tag)) customElements.define(tag, ActivityFeedElement)
}
