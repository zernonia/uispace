// Generated from registry/changelog-timeline/changelog-timeline.spec.mjs: edit the spec, then run `pnpm generate`.
// Releases on a timeline whose line fills as you scroll down it, lighting each release as it passes; older ones load in below.
// <us-changelog-timeline>: set `title`, `subtitle`, `items`, `limit` as properties, listen for  (the event's detail).
import { createChangelogTimeline, type Release } from '@uispace/core/blocks/changelog-timeline'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class ChangelogTimelineElement extends HTMLElement {

  #controller = createChangelogTimeline({
    title: undefined as unknown as string,
    subtitle: undefined,
    items: [] as Release[],
    limit: undefined,
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #title: string = undefined as unknown as string
  get title(): string { return this.#title }
  set title(value: string) {
    this.#title = value
    this.#controller.setTitle(value)
  }

  #subtitle?: string
  get subtitle(): string | undefined { return this.#subtitle }
  set subtitle(value: string | undefined) {
    this.#subtitle = value
    this.#controller.setSubtitle(value)
  }

  #items: Release[] = [] as Release[]
  get items(): Release[] { return this.#items }
  set items(value: Release[]) {
    this.#items = value
    this.#controller.setItems(value)
  }

  #limit?: number
  get limit(): number | undefined { return this.#limit }
  set limit(value: number | undefined) {
    this.#limit = value
    this.#controller.setLimit(value)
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
    n0.setAttribute('data-slot', "changelog-timeline")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('header')
    n1.setAttribute('data-slot', "block-head")
    const n2 = document.createElement('h2')
    const n3 = document.createTextNode('')
    n2.append(n3)
    n1.append(n2)
    const n4 = document.createElement('p')
    const n5 = document.createTextNode('')
    n4.append(n5)
    n1.append(n4)
    n0.append(n1)
    const n6 = document.createElement('ol')
    n6.setAttribute('data-slot', "changelog-timeline-list")
    const n7 = document.createComment('each')
    const n7list = keyed(n7, (e: any) => e.id, (e: any) => {
      const n8 = document.createElement('li')
      n8.setAttribute('data-slot', "changelog-timeline-entry")
      const n9 = document.createElement('div')
      n9.setAttribute('data-slot', "changelog-timeline-when")
      const n10 = document.createElement('time')
      const n11 = document.createTextNode('')
      n10.append(n11)
      n9.append(n10)
      n8.append(n9)
      const n12 = document.createElement('span')
      n12.setAttribute('data-slot', "changelog-timeline-dot")
      n12.setAttribute('aria-hidden', "true")
      n8.append(n12)
      const n13 = document.createElement('div')
      n13.setAttribute('data-slot', "changelog-timeline-body")
      const n14 = document.createElement('p')
      n14.setAttribute('data-slot', "changelog-timeline-tags")
      const n15 = document.createElement('span')
      n15.setAttribute('data-slot', "changelog-timeline-version")
      const n16 = document.createTextNode('')
      n15.append(n16)
      n14.append(n15)
      const n17 = document.createElement('span')
      n17.setAttribute('data-slot', "changelog-timeline-tag")
      const n18 = document.createTextNode('')
      n17.append(n18)
      n14.append(n17)
      n13.append(n14)
      const n19 = document.createElement('h3')
      const n20 = document.createTextNode('')
      n19.append(n20)
      n13.append(n19)
      const n21 = document.createElement('ul')
      const n22 = document.createComment('each')
      const n22list = keyed(n22, (c: any) => c.id, (c: any) => {
        const n23 = document.createElement('li')
        const n24 = document.createTextNode('')
        n23.append(n24)
        const update = (next: any) => {
          c = next
          n24.data = text(c.text)
        }
        update(c)
        return { node: n23, update }
      })
      n21.append(n22)
      n13.append(n21)
      n8.append(n13)
      const update = (next: any) => {
        e = next
        attr(n8, 'data-id', e.id)
        attr(n8, 'data-passed', e.passed ? '' : undefined)
        attr(n10, 'datetime', e.date)
        n11.data = text(e.when)
        n16.data = text(e.version)
        attr(n17, 'data-tag', e.tag)
        n18.data = text(e.tag)
        n20.data = text(e.title)
        n22list(e.changes)
      }
      update(e)
      return { node: n8, update }
    })
    n6.append(n7)
    n0.append(n6)
    const n25 = document.createComment('if')
    const n25show = toggle(n25, () => {
      const n26 = document.createElement('div')
      n26.setAttribute('data-slot', "changelog-timeline-more")
      const n27 = document.createElement('button')
      n27.setAttribute('type', "button")
      n27.setAttribute('data-slot', "button")
      n27.setAttribute('data-variant', "outline")
      n27.addEventListener('click', () => controller.more())
      const n28 = document.createTextNode('')
      n27.append(n28)
      n26.append(n27)
      return { nodes: [n26], update: () => {
        n28.data = text(state.rest)
      } }
    }, undefined)
    n0.append(n25)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n0.style.setProperty('--progress', text(state.progress))
      n3.data = text(state.title)
      n5.data = text(state.subtitle)
      n7list(state.entries)
      n25show(Boolean(state.more))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'changelog-timeline', controller: controller, agent: {'actions':{'more':'Load older releases.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineChangelogTimeline(tag = 'us-changelog-timeline') {
  if (!customElements.get(tag)) customElements.define(tag, ChangelogTimelineElement)
}
