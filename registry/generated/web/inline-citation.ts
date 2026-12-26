// Generated from registry/inline-citation/inline-citation.spec.mjs: edit the spec, then run `pnpm generate`.
// Numbered sources inside the sentence. Point at one and a card shows the page and the exact line it came from; move to the next and the card follows.
// <us-inline-citation>: set `text`, `sources`, `label` as properties, listen for "open" (the event's detail).
import { createInlineCitation, type Citation } from '@uispace/core/inline-citation'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class InlineCitationElement extends HTMLElement {

  #controller = createInlineCitation({
    text: undefined as unknown as string,
    sources: [] as Citation[],
    label: undefined,
    onOpen: (detail) => this.dispatchEvent(new CustomEvent('open', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #text: string = undefined as unknown as string
  get text(): string { return this.#text }
  set text(value: string) {
    this.#text = value
    this.#controller.setText(value)
  }

  #sources: Citation[] = [] as Citation[]
  get sources(): Citation[] { return this.#sources }
  set sources(value: Citation[]) {
    this.#sources = value
    this.#controller.setSources(value)
  }

  #label?: string
  get label(): string | undefined { return this.#label }
  set label(value: string | undefined) {
    this.#label = value
    this.#controller.setLabel(value)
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
    n0.setAttribute('data-slot', "inline-citation")
    n0.setAttribute('role', "group")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('p')
    n1.setAttribute('data-slot', "inline-citation-text")
    const n2 = document.createComment('each')
    const n2list = keyed(n2, (x: any) => x.id, (x: any) => {
      const n3 = document.createElement('span')
      const n4 = document.createComment('if')
      const n4show = toggle(n4, () => {
        const n5 = document.createElement('a')
        n5.setAttribute('data-slot', "inline-citation-mark")
        n5.setAttribute('target', "_blank")
        n5.setAttribute('rel', "noopener")
        const n6 = document.createTextNode('')
        n5.append(n6)
        return { nodes: [n5], update: () => {
          attr(n5, 'href', x.href)
          attr(n5, 'data-id', x.id)
          attr(n5, 'data-n', x.n)
          attr(n5, 'data-on', state.at === x.id ? '' : undefined)
          attr(n5, 'aria-label', x.label)
          attr(n5, 'aria-describedby', state.at === x.id ? 'inline-citation-source' : undefined)
          n6.data = text(x.text)
        } }
      }, () => {
        const n7 = document.createTextNode('')
        return { nodes: [n7], update: () => {
          n7.data = text(x.text)
        } }
      })
      n3.append(n4)
      const update = (next: any) => {
        x = next
        n4show(Boolean(x.cite))
      }
      update(x)
      return { node: n3, update }
    })
    n1.append(n2)
    n0.append(n1)
    const n8 = document.createComment('if')
    const n8show = toggle(n8, () => {
      const n9 = document.createElement('div')
      n9.setAttribute('data-slot', "inline-citation-card")
      n9.setAttribute('id', "inline-citation-source")
      n9.setAttribute('popover', "manual")
      const n10 = document.createElement('span')
      n10.setAttribute('data-slot', "inline-citation-site")
      const n11 = document.createElement('i')
      n11.setAttribute('aria-hidden', "true")
      const n12 = document.createTextNode('')
      n11.append(n12)
      n10.append(n11)
      const n13 = document.createTextNode('')
      n10.append(n13)
      const n14 = document.createComment('if')
      const n14show = toggle(n14, () => {
        const n15 = document.createElement('time')
        const n16 = document.createTextNode('')
        n15.append(n16)
        return { nodes: [n15], update: () => {
          n16.data = text(state.source.date)
        } }
      }, undefined)
      n10.append(n14)
      n9.append(n10)
      const n17 = document.createElement('a')
      n17.setAttribute('data-slot', "inline-citation-title")
      n17.setAttribute('target', "_blank")
      n17.setAttribute('rel', "noopener")
      n17.setAttribute('tabindex', "-1")
      const n18 = document.createTextNode('')
      n17.append(n18)
      n9.append(n17)
      const n19 = document.createComment('if')
      const n19show = toggle(n19, () => {
        const n20 = document.createElement('blockquote')
        const n21 = document.createTextNode('')
        n20.append(n21)
        return { nodes: [n20], update: () => {
          n21.data = text(state.source.quote)
        } }
      }, undefined)
      n9.append(n19)
      return { nodes: [n9], update: () => {
        attr(n9, 'data-up', state.up ? '' : undefined)
        n9.style.setProperty('--x', text(state.x))
        n9.style.setProperty('--y', text(state.y))
        n12.data = text(state.source.n)
        n13.data = text(state.source.site)
        n14show(Boolean(state.source.date))
        attr(n17, 'href', state.source.url)
        n18.data = text(state.source.title)
        n19show(Boolean(state.source.quote))
      } }
    }, undefined)
    n0.append(n8)
    const update = () => {
      state = controller.getState()
      attr(n0, 'aria-label', state.label)
      attr(n0, 'class', (this.className || undefined))
      n2list(state.parts)
      n8show(Boolean(state.open))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'inline-citation', controller: controller, agent: {'actions':[]} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineInlineCitation(tag = 'us-inline-citation') {
  if (!customElements.get(tag)) customElements.define(tag, InlineCitationElement)
}
